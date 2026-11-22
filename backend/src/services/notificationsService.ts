import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/errors.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client.js";
import type { NotificationQuery } from "../types/notification.types.js";
import type { notification_type, Prisma } from "@prisma/client";

import type { NotificationPayload } from "../types/notification.types.js";
import { NotificationPayloadSchema } from "../validations/notificationValidation.js";

const createNotification = async (
	userId: string,
	tx: Prisma.TransactionClient,
	type: notification_type,
	payload: NotificationPayload,
	eventId: string,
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
			include: {
				events: {
					select: {
						id: true,
						title: true,
					},
				},
			},
		});
	} catch (err) {
		console.error("Failed to create notification:", err);
	}
};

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
	const [notifications, totalCount, unreadCount] = await Promise.all([
		prisma.notifications.findMany({
			where,
			skip: (query.page - 1) * query.limit,
			take: query.limit,
			orderBy: [{ created_at: "desc" }, { id: "desc" }],
			include: {
				events: {
					select: {
						id: true,
						title: true,
					},
				},
			},
		}),
		prisma.notifications.count({
			where,
		}),
		prisma.notifications.count({
			where: {
				user_id: userId,
				is_read: false,
			},
		}),
	]);
	return { notifications, totalCount, unreadCount };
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
		const result = await prisma.notifications.updateMany({
			where: {
				id: notificationId,
				user_id: userId,
			},
			data: {
				is_read: true,
				updated_at: new Date(),
				read_at: new Date(),
			},
		});
		if (result.count === 0) {
			throw new AppError(404, "Notification not found");
		}
		const notification = await prisma.notifications.findFirstOrThrow({
			where: {
				id: notificationId,
				user_id: userId,
			},
			include: {
				events: {
					select: {
						id: true,
						title: true,
					},
				},
			},
		});
		return notification;
	} catch (err) {
		if (err instanceof PrismaClientKnownRequestError) {
			if (err.code === "P2025") {
				throw new AppError(404, "Notification not found");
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
};
