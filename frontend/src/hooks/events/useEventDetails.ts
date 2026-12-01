import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import i18n from "@/i18n";
import { fetchEventById } from "@/services/eventService";
import type { ApiErrorResponse } from "@/types";

export const useEventDetails = (id: string | undefined) => {
	const {
		data: event = null,
		isPending: loading,
		error,
	} = useQuery({
		queryKey: ["event", id],
		queryFn: () => fetchEventById(id!),
		enabled: Boolean(id),
	});

	if (!id) {
		return { event: null, loading: false, error: i18n.t("UseEventDetails.missingId") };
	}

	let errorMessage: string | null = null;
	if (error) {
		errorMessage = i18n.t("UseEventDetails.loadError");
		if (isAxiosError<ApiErrorResponse>(error)) {
			errorMessage = error.response?.data?.message ?? errorMessage;
		}
	}

	return { event, loading, error: errorMessage };
};

export default useEventDetails;
