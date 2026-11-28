import { useQuery } from "@tanstack/react-query";

import { fetchEventPage } from "@/services/eventService";
import type { EventFilters, EventPageMeta } from "@/types";

export const useEventPage = (filters: EventFilters, page: number, limit = 12) => {
	const { data, error, isPending, refetch } = useQuery({
		queryKey: ["events", "page", filters, page, limit],
		queryFn: () => fetchEventPage({ ...filters, page, limit }),
	});

	const meta: EventPageMeta = data?.meta ?? {
		page,
		limit,
		totalPages: 0,
		totalItems: 0,
	};

	return {
		events: data?.events ?? [],
		meta,
		loading: isPending,
		error: error?.message ?? null,
		refetch,
	};
};

export default useEventPage;
