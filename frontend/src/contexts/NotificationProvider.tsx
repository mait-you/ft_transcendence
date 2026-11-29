import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
	type ReactNode,
} from "react";

import { useAuth } from "@/hooks/auth/useAuth";
import {
	fetchNotifications,
	markAllNotificationsRead,
	markNotificationRead,
} from "@/services/notificationsService";
import {
	connectSocket,
	disconnectSocket,
	getSocketState,
	subscribeToNotificationEvents,
	subscribeToSocketState,
} from "@/services/socket";
import type { NotificationsPage } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";
import {
	addNotification,
	notificationsQueryKey,
	setAllNotificationsRead,
	setNotificationRead,
} from "@/utils/notificationCache";
import { NotificationPayloadSchema } from "@/validations/notificationValidation";

import { NotificationContext } from "./NotificationContext";

const subscribeToSocketStore = (onChange: () => void) => subscribeToSocketState(() => onChange());

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
	const { accessToken, updateAccessToken } = useAuth();
	const queryClient = useQueryClient();
	const [actionError, setActionError] = useState<string | null>(null);
	const hasConnectedRef = useRef(false);
	const socketState = useSyncExternalStore(subscribeToSocketStore, getSocketState);

	const {
		data,
		error: queryError,
		isPending,
		refetch,
	} = useQuery({
		queryKey: notificationsQueryKey,
		queryFn: () => fetchNotifications(),
		enabled: Boolean(accessToken),
	});

	const updatePage = useCallback(
		(updater: (page: NotificationsPage) => NotificationsPage) =>
			queryClient.setQueryData<NotificationsPage>(notificationsQueryKey, (page) =>
				page ? updater(page) : page,
			),
		[queryClient],
	);

	const refresh = useCallback(() => void refetch(), [refetch]);

	useEffect(() => {
		if (!accessToken) {
			return;
		}
		connectSocket(accessToken, { onTokenRefreshed: updateAccessToken });
		const unsubscribe = subscribeToNotificationEvents({
			"notification:new": (notification) => {
				const parsedPayload = NotificationPayloadSchema.safeParse(notification.payload);
				if (!parsedPayload.success) {
					void queryClient.invalidateQueries({ queryKey: notificationsQueryKey });
					return;
				}
				if (!queryClient.getQueryData<NotificationsPage>(notificationsQueryKey)) {
					void queryClient.invalidateQueries({ queryKey: notificationsQueryKey });
					return;
				}
				updatePage((page) =>
					addNotification(page, { ...notification, payload: parsedPayload.data }),
				);
			},
			"notification:sync": ({ unreadCount }) =>
				updatePage((page) => ({ ...page, unreadCount })),
			"notification:read": ({ id, read_at }) =>
				updatePage((page) => setNotificationRead(page, id, read_at)),
			"notification:read-all": () =>
				updatePage((page) => setAllNotificationsRead(page, new Date().toISOString())),
		});
		return () => {
			unsubscribe();
			disconnectSocket();
		};
	}, [accessToken, queryClient, updateAccessToken, updatePage]);

	useEffect(() => {
		if (accessToken) {
			return;
		}
		queryClient.removeQueries({ queryKey: notificationsQueryKey });
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setActionError(null);
		hasConnectedRef.current = false;
	}, [accessToken, queryClient]);

	useEffect(() => {
		if (socketState !== "connected") {
			return;
		}
		if (!hasConnectedRef.current) {
			hasConnectedRef.current = true;
			return;
		}
		void refetch();
	}, [socketState, refetch]);

	const markRead = useCallback(
		async (id: string) => {
			const previous = queryClient.getQueryData<NotificationsPage>(notificationsQueryKey);
			const notification = previous?.notifications.find((item) => item.id === id);
			if (!previous || !notification || notification.is_read) {
				return;
			}
			setActionError(null);
			updatePage((page) => setNotificationRead(page, id, new Date().toISOString()));
			try {
				const result = await markNotificationRead(id);
				updatePage((page) => setNotificationRead(page, id, result.read_at));
			} catch (error) {
				queryClient.setQueryData(notificationsQueryKey, previous);
				setActionError(getApiErrorMessage(error, "Failed to mark notification as read"));
			}
		},
		[queryClient, updatePage],
	);

	const markAllRead = useCallback(async () => {
		const previous = queryClient.getQueryData<NotificationsPage>(notificationsQueryKey);
		if (!previous) {
			return;
		}
		setActionError(null);
		updatePage((page) => setAllNotificationsRead(page, new Date().toISOString()));
		try {
			await markAllNotificationsRead();
		} catch (error) {
			queryClient.setQueryData(notificationsQueryKey, previous);
			setActionError(getApiErrorMessage(error, "Failed to mark notifications as read"));
		}
	}, [queryClient, updatePage]);

	const notifications = accessToken ? data?.notifications : undefined;
	const unreadCount = accessToken ? (data?.unreadCount ?? 0) : 0;
	const error = queryError
		? getApiErrorMessage(queryError, "Failed to load notifications")
		: actionError;

	const value = useMemo(
		() => ({
			notifications: notifications ?? [],
			unreadCount,
			loading: Boolean(accessToken) && isPending,
			error,
			refresh,
			isConnected: Boolean(accessToken) && socketState === "connected",
			markRead,
			markAllRead,
		}),
		[
			notifications,
			unreadCount,
			accessToken,
			isPending,
			error,
			refresh,
			socketState,
			markRead,
			markAllRead,
		],
	);
	return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};
