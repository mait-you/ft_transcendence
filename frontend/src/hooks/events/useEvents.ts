import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import i18n from "@/i18n";
import { fetchEvents } from "@/services/eventService";
import type { ApiErrorResponse } from "@/types";

export const useEvents = () => {
	const {
		data: events = [],
		isPending: loading,
		error,
	} = useQuery({
		queryKey: ["events"],
		queryFn: () => fetchEvents(),
	});

	let errorMessage: string | null = null;
	if (error) {
		errorMessage = i18n.t("UseEvents.error");
		if (isAxiosError<ApiErrorResponse>(error)) {
			errorMessage = error.response?.data?.message ?? errorMessage;
		}
	}

	return { events, loading, error: errorMessage };
};

export default useEvents;
