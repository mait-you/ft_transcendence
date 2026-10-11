import { useEffect, useState } from "react";
import { fetchCategories } from "@/services/categoryService";
import type { Category } from "@/types/category";

const useCategories = () => {
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;

		const loadCategories = async () => {
			try {
				const data = await fetchCategories();

				if (active) setCategories(data);
			} catch {
				if (active) setError("Failed to load categories.");
			}
			if (active) setLoading(false);
		};

		loadCategories();

		return () => {
			active = false;
		};
	}, []);

	return { categories, loading, error };
};

export default useCategories;
