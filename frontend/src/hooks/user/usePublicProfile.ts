import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useTranslation } from "react-i18next";

import { fetchUserById } from "@/services/userService";
import { getApiErrorMessage } from "@/utils/apiError";

export const usePublicProfile = (id: string | undefined) => {
	const { t } = useTranslation();
	const {
		data: user,
		isPending,
		isFetching,
		refetch,
		error,
	} = useQuery({
		queryKey: ["user", id],
		queryFn: () => fetchUserById(id!),
		enabled: Boolean(id),
	});

	const notFound = isAxiosError(error) && error.response?.status === 404;
	const errorMessage = error ? getApiErrorMessage(error, t("Profile.loadError")) : null;

	return {
		user,
		loading: isPending || (isFetching && !user),
		refetch,
		notFound,
		error: errorMessage,
	};
};

export default usePublicProfile;
