import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { fetchUserById } from "@/services/userService";
import type { ApiErrorResponse } from "@/types";

export const usePublicProfile = (id: string | undefined) => {
	const {
		data: user,
		isPending: loading,
		error,
	} = useQuery({
		queryKey: ["user", id],
		queryFn: () => fetchUserById(id!),
		enabled: Boolean(id),
	});

	const notFound = isAxiosError<ApiErrorResponse>(error) && error.response?.status === 404;
	const apiMessage = isAxiosError<ApiErrorResponse>(error)
		? error.response?.data?.message
		: undefined;
	const errorMessage = (Array.isArray(apiMessage) ? apiMessage[0] : apiMessage) ?? null;

	return {
		user,
		loading,
		notFound,
		hasError: Boolean(error),
		errorMessage,
	};
};

export default usePublicProfile;
