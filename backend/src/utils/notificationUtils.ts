import { Prisma } from "@prisma/client";

import type { NotificationDTO } from "../types/notification.types.js";
import { NotificationPayloadSchema } from "../validations/notificationValidation.js";

export const notificationInclude = Prisma.validator<Prisma.notificationsInclude>()({
	events: { select: { id: true, title: true } },
});

export type NotificationWithEvent = Prisma.notificationsGetPayload<{
	include: typeof notificationInclude;
}>;

export const toNotificationDTO = (row: NotificationWithEvent): NotificationDTO => {
	const payload = NotificationPayloadSchema.safeParse(row.payload);

	return {
		id: row.id,
		user_id: row.user_id,
		event_id: row.event_id,
		type: row.type,
		payload: payload.success ? payload.data : null,
		is_read: row.is_read,
		read_at: row.read_at?.toISOString() ?? null,
		created_at: row.created_at?.toISOString() ?? null,
		updated_at: row.updated_at?.toISOString() ?? null,
		event: row.events ? { id: row.events.id, title: row.events.title } : null,
	};
};
