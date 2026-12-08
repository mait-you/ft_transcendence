import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchMyOrganizerApplication } from "@/services/organizerApplicationService";
import { getApiErrorMessage } from "@/utils/apiError";

export const useOrganizerApplication = () => {
	const { user } = useAuth();
	const { t } = useTranslation();
	const { data, isPending, error, refetch } = useQuery({
		queryKey: ["my-organizer-application", user?.id],
		queryFn: ({ signal }) => fetchMyOrganizerApplication(signal),
		enabled: Boolean(user),
	});

	const errorMessage = error ? getApiErrorMessage(error, t("BecomeOrganizer.loadError")) : null;

	return { data, isPending, error: errorMessage, refetch };
};
