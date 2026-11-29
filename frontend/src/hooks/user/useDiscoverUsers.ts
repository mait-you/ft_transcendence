import { useInfiniteQuery } from "@tanstack/react-query";
import useInfiniteScroll from "react-infinite-scroll-hook";

import { fetchUsers } from "@/services/userService";

export const useDiscoverUsers = (isOpen: boolean, search: string) => {
	const q = search.trim();

	const {
		data,
		isPending: loading,
		isFetchingNextPage: loadingMore,
		isFetchNextPageError: loadMoreFailed,
		hasNextPage,
		fetchNextPage,
	} = useInfiniteQuery({
		queryKey: ["users", q],
		queryFn: ({ pageParam }) => fetchUsers({ page: pageParam, q }),
		initialPageParam: 1,
		getNextPageParam: ({ meta }) => (meta.page < meta.totalPages ? meta.page + 1 : undefined),
		enabled: isOpen,
	});

	const loadMore = () => void fetchNextPage();

	const [sentryRef, { rootRef }] = useInfiniteScroll({
		loading: loadingMore,
		hasNextPage,
		onLoadMore: loadMore,
		disabled: loadMoreFailed,
		rootMargin: "0px 0px 48px 0px",
	});

	return {
		users: data?.pages.flatMap((page) => page.users) ?? [],
		loading,
		loadingMore,
		loadMoreFailed,
		hasNextPage,
		loadMore,
		sentryRef,
		rootRef,
	};
};
