import { useQuery } from "@tanstack/react-query";

import { useTranslation } from "react-i18next";
import { fetchCategories } from "@/services/categoryService";
import { getApiErrorMessage } from "@/utils/apiError";

export const useCategories = () => {
	const { t } = useTranslation();
	const {
		data: categories = [],
		isPending: loading,
		error,
		refetch,
	} = useQuery({
		queryKey: ["categories"],
		queryFn: () => fetchCategories(),
	});

	return {
		categories,
		loading,
		error: error ? getApiErrorMessage(error, t("UseCategories.error")) : null,
		refetch,
	};
};

export default useCategories;
