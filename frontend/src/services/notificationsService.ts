import type { ApiSuccessResponse, NotificationReadResult, NotificationsPage } from "@/types";

import api from "./api";

export interface FetchNotificationsParams {
	cursor?: string;
	limit?: number;
	since?: string;
	unreadOnly?: boolean;
}

const fetchNotifications = async (
	params: FetchNotificationsParams = {},
): Promise<NotificationsPage> => {
	const { unreadOnly, ...rest } = params;

	const response = await api.get<ApiSuccessResponse<NotificationsPage>>("/api/notifications", {
		params: {
			...rest,
			...(unreadOnly !== undefined ? { unreadOnly: String(unreadOnly) } : {}),
		},
	});

	return response.data.data;
};

const markNotificationRead = async (id: string): Promise<NotificationReadResult> => {
	const response = await api.patch<ApiSuccessResponse<NotificationReadResult>>(
		`/api/notifications/${id}`,
	);

	return response.data.data;
};

const markAllNotificationsRead = async (): Promise<{ count: number }> => {
	const response = await api.patch<ApiSuccessResponse<{ count: number }>>("/api/notifications");

	return response.data.data;
};

export { fetchNotifications, markNotificationRead, markAllNotificationsRead };
