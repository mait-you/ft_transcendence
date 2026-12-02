import type { TFunction } from "i18next";

import type { NotificationDTO } from "@/types";

export const getNotificationText = (notification: NotificationDTO, t: TFunction): string => {
	const title = notification.event?.title;
	const action = notification.payload?.action;

	switch (action) {
		case "ticket_booked":
			return t(`Notifications.actions.${title ? "ticketBooked" : "ticketBookedNoEvent"}`, {
				event: title,
			});
		case "ticket_sold":
			return t(`Notifications.actions.${title ? "ticketSold" : "ticketSoldNoEvent"}`, {
				event: title,
			});
		case "ticket_cancelled":
			return t(
				`Notifications.actions.${title ? "ticketCancelled" : "ticketCancelledNoEvent"}`,
				{ event: title },
			);
		case "ticket_used":
			return t(`Notifications.actions.${title ? "ticketUsed" : "ticketUsedNoEvent"}`, {
				event: title,
			});
		case "event_approved":
			return t(`Notifications.actions.${title ? "eventApproved" : "eventApprovedNoEvent"}`, {
				event: title,
			});
		case "event_rejected": {
			const reason = notification.payload?.rejectionReason;
			const key = title
				? reason
					? "eventRejectedReason"
					: "eventRejected"
				: reason
					? "eventRejectedReasonNoEvent"
					: "eventRejectedNoEvent";
			return t(`Notifications.actions.${key}`, { event: title, reason });
		}
		case "event_submitted":
			return t(
				`Notifications.actions.${title ? "eventSubmitted" : "eventSubmittedNoEvent"}`,
				{ event: title },
			);
		case "event_awaiting":
			return t(`Notifications.actions.${title ? "eventAwaiting" : "eventAwaitingNoEvent"}`, {
				event: title,
			});
		case "event_reminder":
			return t(`Notifications.actions.${title ? "eventReminder" : "eventReminderNoEvent"}`, {
				event: title,
			});
		default:
			return t("Notifications.generic");
	}
};
