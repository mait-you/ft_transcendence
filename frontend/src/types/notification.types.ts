import { z } from "zod";

import {
	NotificationPayloadSchema,
	NotificationQuerySchema,
} from "@/validations/notificationValidation";

export type NotificationQuery = z.infer<typeof NotificationQuerySchema>;
export type NotificationPayload = z.infer<typeof NotificationPayloadSchema>;
export type NotificationAction = NotificationPayload["action"];

export interface NotificationDTO {
	id: string;
	user_id: string;
	event_id: string | null;
	type: "booking" | "reminder" | "announcement";
	payload: NotificationPayload | null;
	is_read: boolean;
	read_at: string | null;
	created_at: string | null;
	updated_at: string | null;
	event: { id: string; title: string } | null;
}

export interface NotificationsPage {
	notifications: NotificationDTO[];
	unreadCount: number;
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
	};
}

export interface NotificationReadResult {
	id: string;
	is_read: boolean;
	read_at: string | null;
}

export interface ServerToClientEvents {
	"notification:new": (payload: NotificationDTO) => void;
	"notification:read": (payload: { id: string; read_at: string | null }) => void;
	"notification:sync": (payload: { unreadCount: number }) => void;
	"notification:read-all": () => void;
}
