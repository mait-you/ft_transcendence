import { useQuery } from "@tanstack/react-query";

import { useTranslation } from "react-i18next";
import { fetchEvents } from "@/services/eventService";
import { getApiErrorMessage } from "@/utils/apiError";

export const useEvents = () => {
	const { t } = useTranslation();
	const {
		data: events = [],
		isPending: loading,
		error,
	} = useQuery({
		queryKey: ["events"],
		queryFn: () => fetchEvents(),
	});

	const errorMessage = error ? t(getApiErrorMessage(error, "UseEvents.error")) : null;

	return { events, loading, error: errorMessage };
};

export default useEvents;
