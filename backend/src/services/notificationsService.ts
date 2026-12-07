import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/errors.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client.js";
import type { NotificationQuery } from "../types/notification.types.js";
import type { notification_type, Prisma } from "@prisma/client";

import type { NotificationPayload } from "../types/notification.types.js";
import { emitNotification } from "../config/socket.js";
import { NotificationPayloadSchema } from "../validations/notificationValidation.js";
import { notificationInclude, toNotificationDTO } from "../utils/notificationUtils.js";

const createNotification = async (
	userId: string,
	tx: Prisma.TransactionClient,
	type: notification_type,
	payload: NotificationPayload,
	eventId: string | null,
) => {
	try {
		const validatedPayload = NotificationPayloadSchema.parse(payload);
		return await tx.notifications.create({
			data: {
				user_id: userId,
				event_id: eventId,
				type,
				payload: validatedPayload,
				created_at: new Date(),
			},
			include: notificationInclude,
		});
	} catch (err) {
		// A caller's transaction must roll back when one of its writes fails.
		if (tx !== (prisma as unknown as Prisma.TransactionClient)) {
			throw err;
		}
		console.error("Failed to create notification:", err);
	}
};

async function notifyEventChange(
	userIds: string[],
	payload: NotificationPayload,
	eventId: string | null,
): Promise<void> {
	const recipients = [...new Set(userIds)];
	if (recipients.length === 0) {
		return;
	}

	const validatedPayload = NotificationPayloadSchema.safeParse(payload);
	if (!validatedPayload.success) {
		console.error("Failed to create notification:", validatedPayload.error);
		return;
	}

	let rows;
	try {
		rows = await prisma.notifications.createManyAndReturn({
			data: recipients.map((userId) => ({
				user_id: userId,
				event_id: eventId,
				type: "announcement" as const,
				payload: validatedPayload.data,
				created_at: new Date(),
			})),
			include: notificationInclude,
		});
	} catch (err) {
		console.error("Failed to create notifications:", err);
		return;
	}

	for (const row of rows) {
		try {
			emitNotification(row.user_id, toNotificationDTO(row));
		} catch (err) {
			console.error(`Failed to emit notification to ${row.user_id}:`, err);
		}
	}
}

async function notifyAdmins(payload: NotificationPayload, excludeUserId?: string): Promise<void> {
	try {
		const admins = await prisma.users.findMany({
			where: { user_role: "ADMIN", is_active: true },
			select: { id: true },
		});
		await notifyEventChange(
			admins.map(({ id }) => id).filter((id) => id !== excludeUserId),
			payload,
			null,
		);
	} catch (err) {
		console.error("Failed to fetch admins:", err);
	}
}

const fetchUserNotifications = async (userId: string, query: NotificationQuery) => {
	const where: Prisma.notificationsWhereInput = {
		user_id: userId,
	};
	if (query.unreadOnly) {
		where.is_read = false;
	}
	if (query.since) {
		where.created_at = { gt: new Date(query.since) };
	}
	const [[rows, meta], unreadCount] = await Promise.all([
		prisma.notifications
			.paginate({
				where,
				orderBy: [{ created_at: "desc" }, { id: "desc" }],
				include: notificationInclude,
			})
			.withCursor({
				limit: query.limit,
				after: query.cursor,
				getCursor: ({ id }) => id,
				parseCursor: (cursor) => ({ id: cursor }),
			}),
		prisma.notifications.count({
			where: {
				user_id: userId,
				is_read: false,
			},
		}),
	]);
	return {
		notifications: rows.map(toNotificationDTO),
		unreadCount,
		hasMore: meta.hasNextPage,
		nextCursor: meta.hasNextPage ? meta.endCursor : null,
	};
};

const readUserNotifications = async (userId: string) => {
	return await prisma.notifications.updateMany({
		where: {
			user_id: userId,
			is_read: false,
		},
		data: {
			is_read: true,
			updated_at: new Date(),
			read_at: new Date(),
		},
	});
};

const readUserNotificationById = async (userId: string, notificationId: string) => {
	try {
		await prisma.notifications.updateMany({
			where: {
				id: notificationId,
				user_id: userId,
				is_read: false,
			},
			data: {
				is_read: true,
				updated_at: new Date(),
				read_at: new Date(),
			},
		});
		const notification = await prisma.notifications.findFirst({
			where: {
				id: notificationId,
				user_id: userId,
			},
			include: notificationInclude,
		});
		if (!notification) {
			throw new AppError(404, "Notification not found", "NOTIFICATION_NOT_FOUND");
		}
		return notification;
	} catch (err) {
		if (err instanceof PrismaClientKnownRequestError) {
			if (err.code === "P2025") {
				throw new AppError(404, "Notification not found", "NOTIFICATION_NOT_FOUND");
			}
		}
		console.error(`prisma error: ${err}`);
		throw err;
	}
};

export {
	fetchUserNotifications,
	readUserNotifications,
	readUserNotificationById,
	createNotification,
	notifyEventChange,
	notifyAdmins,
};
