import { useInfiniteQuery } from "@tanstack/react-query";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchNotifications } from "@/services/notificationsService";
import type { NotificationFilters } from "@/utils/notificationCache";
import {
	flattenNotifications,
	notificationsKeys,
	type NotificationsData,
} from "@/utils/notificationCache";

export const NOTIFICATIONS_PAGE_SIZE = 20;

export const useNotificationList = (filters: NotificationFilters = {}) => {
	const { accessToken } = useAuth();

	const query = useInfiniteQuery({
		queryKey: notificationsKeys.list(filters),
		queryFn: ({ pageParam }) =>
			fetchNotifications({
				cursor: pageParam,
				limit: NOTIFICATIONS_PAGE_SIZE,
				unreadOnly: filters.unreadOnly,
			}),
		initialPageParam: undefined as string | undefined,
		getNextPageParam: (lastPage) => lastPage.pagination.nextCursor ?? undefined,
		enabled: Boolean(accessToken),
		staleTime: 30_000,
	});

	const data = query.data as NotificationsData | undefined;

	return {
		notifications: flattenNotifications(data),
		unreadCount: data?.pages[0]?.unreadCount ?? 0,
		loading: Boolean(accessToken) && query.isPending,
		error: query.error,
		refresh: query.refetch,
		hasMore: Boolean(query.hasNextPage),
		loadMore: query.fetchNextPage,
		loadingMore: query.isFetchingNextPage,
	};
};
