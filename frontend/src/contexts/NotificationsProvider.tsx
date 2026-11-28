import { isAxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchNotifications } from "@/services/notificationsService";
import type { ApiErrorResponse, NotificationDTO } from "@/types";

import { NotificationContext } from "./NotificationContext";

export const NotificationsProvider = ({ children }: { children: ReactNode }) => {
	const { accessToken } = useAuth();
	const [notifications, setNotifications] = useState<NotificationDTO[]>([]);
	const [unreadCount, setUnreadCount] = useState(0);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [reloadKey, setReloadKey] = useState(0);

	const refresh = useCallback(() => {
		setReloadKey((key) => key + 1);
	}, []);

	useEffect(() => {
		const reset = () => {
			setNotifications([]);
			setUnreadCount(0);
			setError(null);
			setLoading(false);
		};

		if (!accessToken) {
			reset();
			return;
		}

		let active = true;

		const load = async () => {
			setLoading(true);
			setError(null);

			try {
				const page = await fetchNotifications();
				if (!active) {
					return;
				}

				setNotifications(page.notifications);
				setUnreadCount(page.unreadCount);
			} catch (err) {
				if (!active) {
					return;
				}

				setError(
					isAxiosError<ApiErrorResponse>(err)
						? (err.response?.data?.message ?? "Failed to load notifications")
						: "Failed to load notifications",
				);
			} finally {
				if (active) {
					setLoading(false);
				}
			}
		};

		void load();

		return () => {
			active = false;
		};
	}, [accessToken, reloadKey]);

	const value = useMemo(
		() => ({ notifications, unreadCount, loading, error, refresh }),
		[notifications, unreadCount, loading, error, refresh],
	);

	return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};
