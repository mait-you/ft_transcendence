import { useInfiniteQuery } from "@tanstack/react-query";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchFriends } from "@/services/friendshipService";
import type { Pagination } from "@/types";

const defaultMeta: Pagination = {
	page: 1,
	limit: 10,
	totalPages: 0,
	totalItems: 0,
};

export const useFriends = () => {
	const { user } = useAuth();

	const {
		data,
		error,
		isPending: loading,
		isFetchingNextPage: loadingMore,
		isFetchNextPageError: loadMoreFailed,
		hasNextPage,
		fetchNextPage,
		refetch,
	} = useInfiniteQuery({
		queryKey: ["friends", user?.id],
		queryFn: ({ pageParam }) => fetchFriends({ page: pageParam }),
		initialPageParam: 1,
		getNextPageParam: ({ meta }) => (meta.page < meta.totalPages ? meta.page + 1 : undefined),
		enabled: Boolean(user?.id),
	});

	return {
		friends: data?.pages.flatMap((page) => page.friends) ?? [],
		meta: data?.pages.at(-1)?.meta ?? defaultMeta,
		loading,
		loadingMore,
		loadMoreFailed,
		hasNextPage,
		loadMore: () => void fetchNextPage(),
		refetch,
		error: data === undefined ? error : null,
	};
};

export default useFriends;
