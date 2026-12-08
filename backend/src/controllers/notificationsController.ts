import type { RequestHandler, Request, Response } from "express";
import {
	fetchUserNotifications,
	readUserNotifications,
	readUserNotificationById,
} from "../services/notificationsService.js";
import { emitToUser } from "../config/socket.js";
import { uuidSchema, stripBlankQueryParams } from "../validations/globalValidation.js";
import { AppError, sendError } from "../utils/errors.js";
import { NotificationQuerySchema } from "../validations/notificationValidation.js";
import type { NotificationQuery } from "../types/notification.types.js";

const getNotifications: RequestHandler = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const parsedQuery = NotificationQuerySchema.safeParse(
			stripBlankQueryParams(req.query as Record<string, unknown>),
		);
		if (!parsedQuery.success) {
			throw new AppError(400, "Invalid query parameters", "VALIDATION_ERROR");
		}
		const query: NotificationQuery = parsedQuery.data;
		const { notifications, unreadCount, hasMore, nextCursor } = await fetchUserNotifications(
			userId,
			query,
		);
		const resData = {
			notifications,
			unreadCount,
			pagination: {
				limit: query.limit,
				hasMore,
				nextCursor,
			},
		};
		res.json({ status: "success", data: resData });
	} catch (err) {
		return sendError(res, err, "Error getting notifications");
	}
};
const readNotifications: RequestHandler = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const notifications = await readUserNotifications(userId);
		emitToUser(userId, "notification:read-all");
		res.json({ status: "success", data: notifications });
	} catch (err) {
		return sendError(res, err, "Error reading notifications");
	}
};
const readNotificationById: RequestHandler = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const notificationId = uuidSchema.safeParse(req.params.id).data;
		if (!notificationId) {
			throw new AppError(400, "Invalid notification ID", "INVALID_NOTIFICATION_ID");
		}
		const notification = await readUserNotificationById(userId, notificationId);
		const readAt = notification.read_at?.toISOString() ?? null;
		emitToUser(userId, "notification:read", {
			id: notification.id,
			read_at: readAt,
		});
		res.json({
			status: "success",
			data: {
				id: notification.id,
				read_at: readAt,
				is_read: notification.is_read,
			},
		});
	} catch (err) {
		return sendError(res, err, "Error reading notification");
	}
};

export { getNotifications, readNotifications, readNotificationById };
