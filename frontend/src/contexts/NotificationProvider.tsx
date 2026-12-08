import { useQueryClient } from "@tanstack/react-query";
import { toast } from "@heroui/react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
import { ROUTES } from "@/constants";
import { useNotificationList } from "@/hooks/notifications/useNotificationList";
import { markAllNotificationsRead, markNotificationRead } from "@/services/notificationsService";
import {
	connectSocket,
	disconnectSocket,
	getSocketState,
	subscribeToNotificationEvents,
	subscribeToSocketState,
} from "@/services/socket";
import { getApiErrorMessage } from "@/utils/apiError";
import { getNotificationText } from "@/utils/notificationText";
import {
	addNotification,
	findNotification,
	notificationsKeys,
	setAllNotificationsRead,
	setNotificationRead,
	setUnreadCount,
	type NotificationsData,
} from "@/utils/notificationCache";
import { NotificationPayloadSchema } from "@/validations/notificationValidation";
import type { NotificationAction } from "@/types/notification.types";

import { NotificationContext } from "./NotificationContext";

const SILENT_ACTIONS = new Set<NotificationAction>([
	"event_updated",
	"event_unpublished",
	"event_completed",
]);

const subscribeToSocketStore = (onChange: () => void) => subscribeToSocketState(() => onChange());

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
	const location = useLocation();
	const { t } = useTranslation();
	const { accessToken, updateAccessToken } = useAuth();
	const queryClient = useQueryClient();
	const [actionErrorKey, setActionErrorKey] = useState<string | null>(null);
	const hasConnectedRef = useRef(false);
	const toastRef = useRef<(notification: Parameters<typeof getNotificationText>[0]) => void>(
		() => {},
	);
	const socketState = useSyncExternalStore(subscribeToSocketStore, getSocketState);
	const list = useNotificationList();

	const updateCaches = useCallback(
		(updater: (data: NotificationsData) => NotificationsData) => {
			queryClient.setQueriesData<NotificationsData>(
				{ queryKey: notificationsKeys.all },
				(data) => (data ? updater(data) : data),
			);
		},
		[queryClient],
	);

	const snapshotCaches = useCallback(
		() => queryClient.getQueriesData<NotificationsData>({ queryKey: notificationsKeys.all }),
		[queryClient],
	);

	const restoreCaches = useCallback(
		(snapshot: ReturnType<typeof snapshotCaches>) => {
			snapshot.forEach(([key, data]) => queryClient.setQueryData(key, data));
		},
		[queryClient],
	);

	const findCachedNotification = useCallback(
		(id: string) => {
			const caches = queryClient.getQueriesData<NotificationsData>({
				queryKey: notificationsKeys.all,
			});
			for (const [, data] of caches) {
				const notification = findNotification(data, id);
				if (notification) {
					return notification;
				}
			}
			return undefined;
		},
		[queryClient],
	);

	const refresh = useCallback(() => {
		void queryClient.invalidateQueries({ queryKey: notificationsKeys.all });
	}, [queryClient]);

	const clearActionError = useCallback(() => setActionErrorKey(null), []);

	useEffect(() => {
		toastRef.current = (notification) => {
			if (location.pathname === ROUTES.NOTIFICATIONS) {
				return;
			}
			toast(getNotificationText(notification, t));
		};
	}, [location.pathname, t]);

	useEffect(() => {
		if (!accessToken) {
			return;
		}
		connectSocket(accessToken, { onTokenRefreshed: updateAccessToken });
		const unsubscribe = subscribeToNotificationEvents({
			"notification:new": (notification) => {
				const parsedPayload = NotificationPayloadSchema.safeParse(notification.payload);
				if (!parsedPayload.success) {
					refresh();
					return;
				}
				if (!SILENT_ACTIONS.has(parsedPayload.data.action)) {
					toastRef.current(notification);
				}
				if (snapshotCaches().length === 0) {
					refresh();
					return;
				}
				updateCaches((data) =>
					addNotification(data, { ...notification, payload: parsedPayload.data }),
				);
			},
			"notification:sync": ({ unreadCount }) => {
				const caches = snapshotCaches();
				const current = caches[0]?.[1]?.pages[0]?.unreadCount;
				if (caches.length === 0 || current === undefined || current !== unreadCount) {
					refresh();
					return;
				}
				updateCaches((data) => setUnreadCount(data, unreadCount));
			},
			"notification:read": ({ id, read_at }) =>
				updateCaches((data) => setNotificationRead(data, id, read_at)),
			"notification:read-all": () =>
				updateCaches((data) => setAllNotificationsRead(data, new Date().toISOString())),
		});
		return () => {
			unsubscribe();
			disconnectSocket();
		};
	}, [accessToken, updateAccessToken, updateCaches, snapshotCaches, refresh]);

	useEffect(() => {
		if (accessToken) {
			return;
		}
		queryClient.removeQueries({ queryKey: notificationsKeys.all });
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setActionErrorKey(null);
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
		refresh();
	}, [socketState, refresh]);

	const markRead = useCallback(
		async (id: string) => {
			const notification = findCachedNotification(id);
			if (!notification || notification.is_read) {
				return;
			}
			setActionErrorKey(null);
			const snapshot = snapshotCaches();
			updateCaches((data) => setNotificationRead(data, id, new Date().toISOString()));
			try {
				const result = await markNotificationRead(id);
				updateCaches((data) => setNotificationRead(data, id, result.read_at));
			} catch (error) {
				restoreCaches(snapshot);
				setActionErrorKey(getApiErrorMessage(error, "Failed to mark notification as read"));
			}
		},
		[findCachedNotification, snapshotCaches, updateCaches, restoreCaches],
	);

	const markAllRead = useCallback(async () => {
		const snapshot = snapshotCaches();
		if (snapshot.length === 0) {
			return;
		}
		setActionErrorKey(null);
		updateCaches((data) => setAllNotificationsRead(data, new Date().toISOString()));
		try {
			await markAllNotificationsRead();
		} catch (error) {
			restoreCaches(snapshot);
			setActionErrorKey(getApiErrorMessage(error, "Failed to mark notifications as read"));
		}
	}, [snapshotCaches, updateCaches, restoreCaches]);

	const notifications = accessToken ? list.notifications : undefined;
	const unreadCount = accessToken ? list.unreadCount : 0;
	const actionError = actionErrorKey ? t(actionErrorKey) : null;
	const error = list.error
		? t(getApiErrorMessage(list.error, "Failed to load notifications"))
		: actionError;

	const value = useMemo(
		() => ({
			notifications: notifications ?? [],
			unreadCount,
			loading: list.loading,
			error,
			actionError,
			clearActionError,
			refresh,
			isConnected: Boolean(accessToken) && socketState === "connected",
			markRead,
			markAllRead,
		}),
		[
			notifications,
			unreadCount,
			list.loading,
			error,
			actionError,
			clearActionError,
			refresh,
			accessToken,
			socketState,
			markRead,
			markAllRead,
		],
	);

	return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};
