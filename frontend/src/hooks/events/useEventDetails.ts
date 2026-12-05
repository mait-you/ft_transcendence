import { useQuery } from "@tanstack/react-query";

import { useTranslation } from "react-i18next";
import { fetchEventById } from "@/services/eventService";
import { getApiErrorMessage } from "@/utils/apiError";

export const useEventDetails = (id: string | undefined) => {
	const { t } = useTranslation();
	const {
		data: event = null,
		isPending: loading,
		error,
		refetch,
	} = useQuery({
		queryKey: ["event", id],
		queryFn: () => fetchEventById(id!),
		enabled: Boolean(id),
	});

	if (!id) {
		return { event: null, loading: false, error: t("UseEventDetails.missingId"), refetch };
	}

	const errorMessage = error ? getApiErrorMessage(error, t("UseEventDetails.loadError")) : null;

	return { event, loading, error: errorMessage, refetch };
};

export default useEventDetails;
