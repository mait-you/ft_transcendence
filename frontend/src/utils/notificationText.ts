import type { TFunction } from "i18next";

import type { NotificationDTO } from "@/types";

const TITLED: Record<string, { withEvent: string; noEvent: string }> = {
	ticket_booked: {
		withEvent: "Notifications.actions.ticketBooked",
		noEvent: "Notifications.actions.ticketBookedNoEvent",
	},
	ticket_sold: {
		withEvent: "Notifications.actions.ticketSold",
		noEvent: "Notifications.actions.ticketSoldNoEvent",
	},
	ticket_cancelled: {
		withEvent: "Notifications.actions.ticketCancelled",
		noEvent: "Notifications.actions.ticketCancelledNoEvent",
	},
	ticket_cancelled_by_attendee: {
		withEvent: "Notifications.actions.ticketCancelledByAttendee",
		noEvent: "Notifications.actions.ticketCancelledByAttendeeNoEvent",
	},
	ticket_used: {
		withEvent: "Notifications.actions.ticketUsed",
		noEvent: "Notifications.actions.ticketUsedNoEvent",
	},
	event_created: {
		withEvent: "Notifications.actions.eventCreated",
		noEvent: "Notifications.actions.eventCreatedNoEvent",
	},
	event_published: {
		withEvent: "Notifications.actions.eventPublished",
		noEvent: "Notifications.actions.eventPublishedNoEvent",
	},
	event_approved: {
		withEvent: "Notifications.actions.eventApproved",
		noEvent: "Notifications.actions.eventApprovedNoEvent",
	},
	event_submitted: {
		withEvent: "Notifications.actions.eventSubmitted",
		noEvent: "Notifications.actions.eventSubmittedNoEvent",
	},
	event_awaiting: {
		withEvent: "Notifications.actions.eventAwaiting",
		noEvent: "Notifications.actions.eventAwaitingNoEvent",
	},
	attendee_removed: {
		withEvent: "Notifications.actions.attendeeRemoved",
		noEvent: "Notifications.actions.attendeeRemovedNoEvent",
	},
};

const PLAIN: Record<string, string> = {
	checkout_expired: "Notifications.actions.checkoutExpired",
	payment_needs_refund: "Notifications.actions.paymentNeedsRefund",
	account_deactivated: "Notifications.actions.accountDeactivated",
	account_reactivated: "Notifications.actions.accountReactivated",
	event_suspended: "Notifications.actions.eventSuspended",
	event_restored: "Notifications.actions.eventRestored",
	event_deleted: "Notifications.actions.eventDeleted",
	event_updated: "Notifications.actions.eventUpdated",
	event_unpublished: "Notifications.actions.eventUnpublished",
	event_completed: "Notifications.actions.eventCompleted",
	application_submitted: "Notifications.actions.applicationSubmitted",
	application_approved: "Notifications.actions.applicationApproved",
	application_rejected: "Notifications.actions.applicationRejected",
	application_withdrawn: "Notifications.actions.applicationWithdrawn",
};

export const getNotificationText = (notification: NotificationDTO, t: TFunction): string => {
	const title =
		notification.payload && "eventTitle" in notification.payload
			? notification.payload.eventTitle
			: notification.event?.title;
	const action = notification.payload?.action;

	if (action && Object.hasOwn(TITLED, action)) {
		const entry = TITLED[action];
		return t(title ? entry.withEvent : entry.noEvent, { event: title });
	}
	if (action && Object.hasOwn(PLAIN, action)) {
		return t(PLAIN[action], { event: title });
	}
	if (action === "event_rejected") {
		const reason = notification.payload?.rejectionReason;
		const key = title
			? reason
				? "Notifications.actions.eventRejectedReason"
				: "Notifications.actions.eventRejected"
			: reason
				? "Notifications.actions.eventRejectedReasonNoEvent"
				: "Notifications.actions.eventRejectedNoEvent";
		return t(key, { event: title, reason });
	}
	if (action === "role_changed") {
		return t("Notifications.actions.roleChanged", {
			role: t(`Notifications.roles.${notification.payload.role.toLowerCase()}`, {
				defaultValue: notification.payload.role,
			}),
		});
	}
	return t("Notifications.generic");
};
