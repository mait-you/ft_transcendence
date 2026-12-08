import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { fetchEventPage } from "@/services/eventService";
import type { EventFilters, EventPageMeta } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export const useEventPage = (filters: EventFilters, page: number, limit = 12) => {
	const { t } = useTranslation();
	const { data, error, isPending, isFetching, refetch } = useQuery({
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
		loading: isPending || (isFetching && !data),
		error: error ? t(getApiErrorMessage(error, "Home.eventsError")) : null,
		refetch,
	};
};

export default useEventPage;
