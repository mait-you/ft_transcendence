import {
	NotificationPayloadSchema,
	NotificationQuerySchema,
} from "../validations/notificationValidation.js";
import { z } from "zod";

export type NotificationQuery = z.infer<typeof NotificationQuerySchema>;
export type NotificationPayload = z.infer<typeof NotificationPayloadSchema>;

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
