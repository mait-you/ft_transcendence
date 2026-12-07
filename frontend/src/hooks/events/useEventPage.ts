import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { fetchEventPage } from "@/services/eventService";
import type { EventFilters, EventPageMeta } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export interface UseEventPageOptions {
	enabled?: boolean;
	keepPreviousData?: boolean;
}

export const useEventPage = (
	filters: EventFilters,
	page: number,
	limit = 12,
	options: UseEventPageOptions = {},
) => {
	const { t } = useTranslation();
	const { data, error, isPending, isFetching, refetch } = useQuery({
		queryKey: ["events", "page", filters, page, limit],
		queryFn: ({ signal }) => fetchEventPage({ ...filters, page, limit }, signal),
		enabled: options.enabled ?? true,
		placeholderData: options.keepPreviousData ? keepPreviousData : undefined,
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
		error: error ? getApiErrorMessage(error, t("Home.eventsError")) : null,
		refetch,
	};
};

export default useEventPage;
