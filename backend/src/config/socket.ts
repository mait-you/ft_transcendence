import { type Server } from "node:http";
import { Server as IOServer } from "socket.io";
import { authenticateSocketUser } from "../middleware/authMiddleware.js";
import { prisma } from "../config/prisma.js";
import type { NotificationDTO } from "../types/notification.types.js";
import { uuidSchema } from "../validations/globalValidation.js";

let io: IOServer | undefined;

type AckResponse = { ok: true } | { ok: false; error: string };

type Ack = (response: AckResponse) => void;

const reply = (ack: unknown, response: AckResponse) => {
	if (typeof ack === "function") {
		(ack as Ack)(response);
	}
};

const logSocketError = (context: string, error: unknown) => {
	console.error(`[socket] ${context}: ${error}`);
};

// Adapters may return a promise as well as throw synchronously. Neither may
// turn an already-committed write into a failed request.
const catchAsync = (result: unknown) => {
	if (result && typeof (result as Promise<unknown>).catch === "function") {
		void (result as Promise<unknown>).catch((error: unknown) =>
			logSocketError("async adapter operation", error),
		);
	}
};

const requestedEventId = (payload: unknown) => {
	const parsed = uuidSchema.safeParse((payload as { eventId?: unknown } | undefined)?.eventId);
	return parsed.success ? parsed.data.toLowerCase() : "";
};

const publishedEventFor = async (payload: unknown) => {
	if (!payload || typeof payload !== "object") {
		return null;
	}
	const parsed = uuidSchema.safeParse((payload as { eventId?: unknown }).eventId);
	if (!parsed.success) {
		return null;
	}
	return prisma.events.findFirst({
		where: { id: parsed.data, event_status: "published" },
		select: { id: true },
	});
};

const options = {
	connectionStateRecovery: {
		maxDisconnectionDuration: 5 * 60 * 1000, // 5min
		skipMiddlewares: false,
	},
	cors: {
		origin: process.env.FRONTEND_URL || "https://localhost:8443",
		credentials: true, // withCredentials option needed in frontend
		methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
		allowedHeaders: ["Content-Type", "Authorization"],
	},
	pingInterval: 30000,
	pingTimeout: 50000,
};

export function initSocket(server: Server) {
	io = new IOServer(server, options);

	io.use(authenticateSocketUser);

	io.on("connection", async (socket) => {
		// The client re-subscribes every wanted room on each connect, so drop
		// event rooms restored by connection-state recovery.
		if (socket.recovered) {
			for (const room of [...socket.rooms]) {
				if (room.startsWith("event:")) {
					try {
						void Promise.resolve(socket.leave(room)).catch((error) =>
							logSocketError("failed to leave restored event room", error),
						);
					} catch (error) {
						logSocketError("failed to leave restored event room", error);
					}
				}
			}
		}

		// A subscribe that is still awaiting its lookup must not join after a
		// later unsubscribe (or a disconnect) for the same event.
		let generation = 0;
		const subscriptions = new Map<string, number>();

		const releaseIfOwned = async (key: string, current: number) => {
			const owned = subscriptions.get(key) === current;
			if (owned) {
				subscriptions.delete(key);
			}
			// A superseded handler may have joined the room before this lookup
			// found the event gone or failed, so drop it when this handler still owns it.
			if (owned && !socket.disconnected) {
				try {
					await socket.leave(`event:${key}`);
				} catch (error) {
					logSocketError("failed to leave event room", error);
				}
			}
		};

		socket.on("event:subscribe", async (payload: unknown, ack?: unknown) => {
			const key = requestedEventId(payload);
			if (!key) {
				reply(ack, { ok: false, error: "Invalid event id" });
				return;
			}
			const current = ++generation;
			subscriptions.set(key, current);
			// Supersede is per room: another event's subscribe/unsubscribe must not
			// cancel this lookup.
			const superseded = () => socket.disconnected || subscriptions.get(key) !== current;
			try {
				const event = await publishedEventFor(payload);
				if (superseded()) {
					if (!socket.disconnected) {
						reply(ack, { ok: false, error: "Superseded" });
					}
					return;
				}
				if (!event) {
					await releaseIfOwned(key, current);
					if (!socket.disconnected) {
						reply(ack, { ok: false, error: "Event is not available" });
					}
					return;
				}
				await socket.join(`event:${event.id}`);
				// An unsubscribe (or newer subscribe) may have arrived while the
				// adapter was joining. Only leave when nothing newer owns the room.
				if (superseded()) {
					if (socket.disconnected || !subscriptions.has(key)) {
						await socket.leave(`event:${event.id}`);
					}
					if (!socket.disconnected) {
						reply(ack, { ok: false, error: "Superseded" });
					}
					return;
				}
				reply(ack, { ok: true });
			} catch (error) {
				await releaseIfOwned(key, current);
				logSocketError("failed to subscribe to event", error);
				if (!socket.disconnected) {
					reply(ack, { ok: false, error: "Failed to subscribe" });
				}
			}
		});

		socket.on("event:unsubscribe", async (payload: unknown, ack?: unknown) => {
			const key = requestedEventId(payload);
			if (!key) {
				reply(ack, { ok: false, error: "Invalid event id" });
				return;
			}
			subscriptions.delete(key);
			try {
				await socket.leave(`event:${key}`);
				reply(ack, { ok: true });
			} catch (error) {
				logSocketError("failed to unsubscribe from event", error);
				reply(ack, { ok: false, error: "Failed to unsubscribe" });
			}
		});

		socket.on("disconnect", (reason) => {
			subscriptions.clear();
			console.log(`${socket.id} disconnected because: ${reason}`);
		});

		// Room membership is attached after the listeners so an early subscribe
		// is never dropped. A non-admin must never keep the privileged room, so
		// that leave happens first among the awaited steps.
		try {
			if (socket.data.role === "ADMIN") {
				await socket.join("role:admin");
			} else {
				await socket.leave("role:admin");
			}
		} catch (error) {
			logSocketError("failed to sync admin room", error);
		}

		try {
			await socket.join(`user:${socket.data.userId}`);
		} catch (error) {
			logSocketError("failed to join user room", error);
		}

		try {
			const unreadCount = await prisma.notifications.count({
				where: {
					user_id: socket.data.userId,
					is_read: false,
				},
			});
			socket.emit("notification:sync", { unreadCount });
		} catch (error) {
			logSocketError("failed to sync notifications", error);
		}
	});
	return io;
}

export function getIo() {
	return io;
}

function runOnIo(
	context: string,
	action: (server: IOServer) => unknown,
	logMissing = true,
): boolean {
	if (!io) {
		if (logMissing) {
			console.error("io is not initialized");
		}
		return false;
	}
	try {
		catchAsync(action(io));
		return true;
	} catch (error) {
		logSocketError(context, error);
		return false;
	}
}

export function emitToUser(userId: string, event: string, payload?: unknown) {
	return runOnIo("user emit failed", (server) =>
		server.to(`user:${userId}`).emit(event, payload),
	);
}

export function emitNotification(userId: string, notification: NotificationDTO) {
	return emitToUser(userId, "notification:new", notification);
}

export type AdminRefreshScope = "events" | "applications" | "users";

export function emitAdminRefresh(scope: AdminRefreshScope) {
	return runOnIo("admin refresh failed", (server) =>
		server.to("role:admin").emit("admin:refresh", { scope }),
	);
}

export function emitEventInventory(eventId: string, remaining: number | null) {
	return runOnIo("event inventory failed", (server) =>
		server.to(`event:${eventId}`).emit("event:inventory", { eventId, remaining }),
	);
}

/** Keeps already-connected sockets in sync when a user's admin role changes. */
export function syncAdminRoom(userId: string, isAdmin: boolean) {
	return runOnIo("admin room sync failed", (server) => {
		const room = server.in(`user:${userId}`);
		return isAdmin ? room.socketsJoin("role:admin") : room.socketsLeave("role:admin");
	});
}

export function disconnectUser(userId: string) {
	return runOnIo(
		"user disconnect failed",
		(server) => server.in(`user:${userId}`).disconnectSockets(true),
		false,
	);
}
