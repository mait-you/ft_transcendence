import { z } from "zod";

import { NotificationPayloadSchema } from "@/validations/notificationValidation";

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
		limit: number;
		hasMore: boolean;
		nextCursor: string | null;
	};
}

export interface NotificationReadResult {
	id: string;
	is_read: boolean;
	read_at: string | null;
}
