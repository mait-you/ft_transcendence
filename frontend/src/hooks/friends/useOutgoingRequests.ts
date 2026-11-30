import { useInfiniteQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchOutgoingRequests } from "@/services/friendshipService";
import type { ApiErrorResponse, Pagination } from "@/types";

const defaultMeta: Pagination = {
	page: 1,
	limit: 10,
	totalPages: 0,
	totalItems: 0,
};

export const useOutgoingRequests = () => {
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
		queryKey: ["outgoing", user?.id],
		queryFn: ({ pageParam }) => fetchOutgoingRequests({ page: pageParam }),
		initialPageParam: 1,
		getNextPageParam: ({ meta }) => (meta.page < meta.totalPages ? meta.page + 1 : undefined),
		enabled: Boolean(user?.id),
	});

	let message: string | undefined;

	if (isAxiosError<ApiErrorResponse>(error)) {
		const apiMessage = error.response?.data?.message;
		message = Array.isArray(apiMessage) ? apiMessage[0] : apiMessage;
	}

	return {
		outgoingRequests: data?.pages.flatMap((page) => page.requests) ?? [],
		meta: data?.pages.at(-1)?.meta ?? defaultMeta,
		loading,
		loadingMore,
		loadMoreFailed,
		hasNextPage,
		loadMore: () => void fetchNextPage(),
		refetch,
		error:
			data === undefined && error
				? (message ?? "Failed to load outgoing friend requests.")
				: null,
	};
};

export default useOutgoingRequests;
