import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { fetchCategories } from "@/services/categoryService";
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

				if (active) setCategories(data);
			} catch (error) {
				if (!active) return;
				let message = "Failed to load categories.";
				if (isAxiosError(error)) {
					if (error.response?.status === 400) {
						message = "Invalid categories request.";
					} else if (error.response?.status === 404) {
						message = "Categories endpoint not found.";
					}
				}
				setError(message);
			} finally {
				if (active) setLoading(false);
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
