import pool from "../config/db.js";
import type { Category } from "../types/category.types.js";

export async function fetchAllCategories(): Promise<Category[]> {
	const result = await pool.query("SELECT id, categorie_name, categorie_desc FROM categories");
	return result.rows;
}
