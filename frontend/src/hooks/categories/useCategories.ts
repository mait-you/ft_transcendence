import { useEffect, useState } from "react";
import i18n from "@/i18n";
import { fetchCategories } from "@/services/categoryService";
import { getApiErrorMessage } from "@/utils/apiError";
import type { Category } from "@/types";

export const useCategories = () => {
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;

		const loadCategories = async () => {
			try {
				const data = await fetchCategories();

				if (active) {
					setCategories(data);
				}
			} catch (error) {
				if (!active) {
					return;
				}
				setError(getApiErrorMessage(error, i18n.t("UseCategories.error")));
			}
			if (active) {
				setLoading(false);
			}
		};

		loadCategories();

		return () => {
			active = false;
		};
	}, []);

	return { categories, loading, error };
};

export default useCategories;
