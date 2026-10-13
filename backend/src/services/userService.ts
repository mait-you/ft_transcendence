import pool from "../config/db.js";
import type { User, PublicUser, MeUser } from "../types/user.types.js";

const PUBLIC_USER_COLUMNS = `id, display_name, avatar_url, bio`;

const ME_USER_COLUMNS = `id, email, display_name, avatar_url, bio, user_lang, user_role,
created_at, updated_at`;

async function fetchAllUsers(): Promise<PublicUser[]> {
	const result = await pool.query<PublicUser>(
		`SELECT ${PUBLIC_USER_COLUMNS} FROM users WHERE is_active = TRUE`,
	);
	return result.rows;
}

async function fetchUserById(id: string): Promise<PublicUser | null> {
	const result = await pool.query<PublicUser>(
		`SELECT ${PUBLIC_USER_COLUMNS} FROM users WHERE id = $1 AND is_active = TRUE`,
		[id],
	);
	return result.rows[0] || null;
}

async function fetchMeById(id: string): Promise<MeUser | null> {
	const result = await pool.query<MeUser>(`SELECT ${ME_USER_COLUMNS} FROM users WHERE id = $1`, [
		id,
	]);
	return result.rows[0] || null;
}

async function checkUserById(
	id: string,
): Promise<Pick<User, "id" | "is_active" | "user_role"> | null> {
	const result = await pool.query<Pick<User, "id" | "is_active" | "user_role">>(
		`SELECT id, is_active, user_role FROM users WHERE id = $1;`,
		[id],
	);
	return result.rows[0] || null;
}

export { fetchAllUsers, fetchUserById, fetchMeById, checkUserById };
