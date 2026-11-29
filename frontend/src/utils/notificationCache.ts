import type { NotificationDTO, NotificationsPage } from "@/types";

export const notificationsQueryKey = ["notifications"] as const;

export const addNotification = (page: NotificationsPage, notification: NotificationDTO) => {
	if (page.notifications.some((item) => item.id === notification.id)) {
		return page;
	}
	return {
		...page,
		notifications: [notification, ...page.notifications],
		unreadCount: page.unreadCount + (!notification.is_read ? 1 : 0),
	};
};

export const setNotificationRead = (page: NotificationsPage, id: string, readAt: string | null) => {
	const notification = page.notifications.find((item) => item.id === id);
	if (!notification) {
		return page;
	}
	return {
		...page,
		notifications: page.notifications.map((item) =>
			item.id === id ? { ...item, is_read: true, read_at: readAt } : item,
		),
		unreadCount: Math.max(0, page.unreadCount - (!notification.is_read ? 1 : 0)),
	};
};

export const setAllNotificationsRead = (page: NotificationsPage, readAt: string) => ({
	...page,
	notifications: page.notifications.map((item) => ({ ...item, is_read: true, read_at: readAt })),
	unreadCount: 0,
});
