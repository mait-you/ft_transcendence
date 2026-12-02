import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import i18n from "@/i18n";
import { fetchCategories } from "@/services/categoryService";
import type { ApiErrorResponse } from "@/types";

export const useCategories = () => {
	const {
		data: categories = [],
		isPending: loading,
		error,
		refetch,
	} = useQuery({
		queryKey: ["categories"],
		queryFn: () => fetchCategories(),
	});

	const apiMessage = isAxiosError<ApiErrorResponse>(error)
		? error.response?.data?.message
		: undefined;

	return {
		categories,
		loading,
		error: error ? (apiMessage ?? i18n.t("UseCategories.error")) : null,
		refetch,
	};
};

export default useCategories;
