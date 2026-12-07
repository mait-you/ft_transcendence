import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchMyOrganizerApplication } from "@/services/organizerApplicationService";
import type { OrganizerApplication } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export const useOrganizerApplication = () => {
	const { user } = useAuth();
	const { t } = useTranslation();
	const queryClient = useQueryClient();
	const queryKey = ["my-organizer-application", user?.id];
	const { data, isPending, error, refetch } = useQuery({
		queryKey,
		queryFn: ({ signal }) => fetchMyOrganizerApplication(signal),
		enabled: Boolean(user),
	});

	const setApplication = async (application: OrganizerApplication | null) => {
		await queryClient.cancelQueries({ queryKey, exact: true });
		queryClient.setQueryData(queryKey, application);
	};

	const errorMessage = error ? getApiErrorMessage(error, t("BecomeOrganizer.loadError")) : null;

	return { data, isPending, error: errorMessage, refetch, setApplication };
};
