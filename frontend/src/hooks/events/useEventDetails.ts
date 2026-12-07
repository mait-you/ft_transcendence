import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { useTranslation } from "react-i18next";
import { fetchEventById } from "@/services/eventService";
import { getApiErrorMessage } from "@/utils/apiError";

export const useEventDetails = (id: string | undefined) => {
	const { t } = useTranslation();
	const {
		data: event = null,
		isPending,
		isFetching,
		error,
		refetch,
	} = useQuery({
		queryKey: ["event", id],
		queryFn: () => fetchEventById(id!),
		enabled: Boolean(id),
	});

	if (!id) {
		return {
			event: null,
			loading: false,
			error: t("UseEventDetails.missingId"),
			notFound: false,
			refetch,
		};
	}

	const errorMessage = error ? getApiErrorMessage(error, t("UseEventDetails.loadError")) : null;

	return {
		event,
		loading: isPending || (isFetching && !event),
		error: errorMessage,
		notFound: isAxiosError(error) && error.response?.status === 404,
		refetch,
	};
};

export default useEventDetails;
