import type { RequestHandler, Request, Response } from "express";
import {
	fetchUserNotifications,
	readUserNotifications,
	readUserNotificationById,
} from "../services/notificationsService.js";
import { emitToUser } from "../config/socket.js";
import { STATUS_CODES } from "node:http";
import { uuidSchema, stripBlankQueryParams } from "../validations/globalValidation.js";
import { AppError } from "../utils/errors.js";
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
		if (err instanceof AppError) {
			return res.status(err.statusCode).json({
				status: "error",
				...(err.code && { code: err.code }),
				message: err.message,
			});
		}
		console.error(`Error getting notifications: ${err}`);
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: STATUS_CODES[500],
		});
	}
};
const readNotifications: RequestHandler = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const notifications = await readUserNotifications(userId);
		emitToUser(userId, "notification:read-all");
		res.json({ status: "success", data: notifications });
	} catch (err) {
		console.error(`Error reading notifications: ${err}`);
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: STATUS_CODES[500],
		});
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
		emitToUser(userId, "notification:read", {
			id: notification.id,
			read_at: notification.read_at?.toISOString() ?? null,
		});
		res.json({
			status: "success",
			data: {
				id: notification.id,
				read_at: notification.read_at?.toISOString() ?? null,
				is_read: notification.is_read,
			},
		});
	} catch (err) {
		if (err instanceof AppError) {
			return res.status(err.statusCode).json({
				status: "error",
				...(err.code && { code: err.code }),
				message: err.message,
			});
		}
		console.error(`Error reading notification: ${err}`);
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: STATUS_CODES[500],
		});
	}
};

export { getNotifications, readNotifications, readNotificationById };
