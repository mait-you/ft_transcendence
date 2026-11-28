import type { RequestHandler, Request, Response } from "express";
import {
	fetchUserNotifications,
	readUserNotifications,
	readUserNotificationById,
} from "../services/notificationsService.js";
import { emitToUser } from "../config/socket.js";
import { STATUS_CODES } from "node:http";
import { uuidSchema } from "../validations/globalValidation.js";
import { AppError } from "../utils/errors.js";
import { NotificationQuerySchema } from "../validations/notificationValidation.js";
import type { NotificationQuery } from "../types/notification.types.js";
import { toNotificationDTO } from "../utils/notificationUtils.js";

const getNotifications: RequestHandler = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const parsedQuery = NotificationQuerySchema.safeParse(req.query);
		if (!parsedQuery.success) {
			throw new AppError(400, "Invalid query parameters");
		}
		const query: NotificationQuery = parsedQuery.data;
		const { notifications, totalCount, unreadCount } = await fetchUserNotifications(
			userId,
			query,
		);
		const resData = {
			notifications: notifications.map(toNotificationDTO),
			unreadCount,
			pagination: {
				page: query.page,
				limit: query.limit,
				total: totalCount,
				totalPages: Math.ceil(totalCount / query.limit),
			},
		};
		res.json({ status: "success", data: resData });
	} catch (err) {
		if (err instanceof AppError) {
			return res.status(err.statusCode).json({ status: "error", message: err.message });
		}
		console.error(`Error getting notifications: ${err}`);
		res.status(500).json({ status: "error", message: STATUS_CODES[500] });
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
		res.status(500).json({ status: "error", message: STATUS_CODES[500] });
	}
};
const readNotificationById: RequestHandler = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const notificationId = uuidSchema.safeParse(req.params.id).data;
		if (!notificationId) {
			throw new AppError(400, "Invalid notification ID");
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
			return res.status(err.statusCode).json({ status: "error", message: err.message });
		}
		console.error(`Error reading notification: ${err}`);
		res.status(500).json({ status: "error", message: STATUS_CODES[500] });
	}
};

export { getNotifications, readNotifications, readNotificationById };
