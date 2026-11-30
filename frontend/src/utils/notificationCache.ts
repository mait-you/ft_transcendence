import type { InfiniteData } from "@tanstack/react-query";

import type { NotificationDTO, NotificationsPage } from "@/types";

export interface NotificationFilters {
	unreadOnly?: boolean;
}

export type NotificationsData = InfiniteData<NotificationsPage, string | undefined>;

export const notificationsQueryKey = ["notifications"] as const;

export const notificationsKeys = {
	all: notificationsQueryKey,
	list: (filters: NotificationFilters = {}) =>
		[...notificationsQueryKey, "list", { unreadOnly: Boolean(filters.unreadOnly) }] as const,
};

const mapPages = (
	data: NotificationsData,
	updater: (page: NotificationsPage) => NotificationsPage,
): NotificationsData => ({
	...data,
	pages: data.pages.map(updater),
});

export const addNotification = (data: NotificationsData, notification: NotificationDTO) => {
	const exists = data.pages.some((page) =>
		page.notifications.some((item) => item.id === notification.id),
	);
	if (exists) {
		return data;
	}

	const [first, ...rest] = data.pages;
	if (!first) {
		return data;
	}

	const increment = notification.is_read ? 0 : 1;

	return {
		...data,
		pages: [
			{
				...first,
				notifications: [notification, ...first.notifications],
				unreadCount: first.unreadCount + increment,
			},
			...rest.map((page) => ({ ...page, unreadCount: page.unreadCount + increment })),
		],
	};
};

export const setNotificationRead = (data: NotificationsData, id: string, readAt: string | null) => {
	let wasUnread = false;
	let found = false;

	const pages = data.pages.map((page) => {
		if (!page.notifications.some((item) => item.id === id)) {
			return page;
		}
		found = true;
		return {
			...page,
			notifications: page.notifications.map((item) => {
				if (item.id !== id) {
					return item;
				}
				wasUnread = !item.is_read;
				return { ...item, is_read: true, read_at: readAt };
			}),
		};
	});

	if (!found) {
		return data;
	}

	const decrement = wasUnread ? 1 : 0;

	return {
		...data,
		pages: pages.map((page) => ({
			...page,
			unreadCount: Math.max(0, page.unreadCount - decrement),
		})),
	};
};

export const setAllNotificationsRead = (data: NotificationsData, readAt: string) =>
	mapPages(data, (page) => ({
		...page,
		notifications: page.notifications.map((item) => ({
			...item,
			is_read: true,
			read_at: readAt,
		})),
		unreadCount: 0,
	}));

export const setUnreadCount = (data: NotificationsData, unreadCount: number) =>
	mapPages(data, (page) => ({ ...page, unreadCount }));

export const flattenNotifications = (data?: NotificationsData) => {
	if (!data) {
		return [];
	}

	const seen = new Set<string>();

	return data.pages
		.flatMap((page) => page.notifications)
		.filter((notification) => {
			if (seen.has(notification.id)) {
				return false;
			}
			seen.add(notification.id);
			return true;
		});
};

export const findNotification = (data: NotificationsData | undefined, id: string) =>
	data?.pages.flatMap((page) => page.notifications).find((item) => item.id === id);
