import pool from "../config/db.js";
import type { User, AuthUserResponse } from "../types/user.types.js";

async function findUserByEmail(email: string): Promise<User | null> {
	const result = await pool.query<User>("SELECT * FROM users WHERE email = $1 LIMIT 1;", [email]);
	return result.rows[0] || null;
}

async function findUserByGoogleID(googleID: string): Promise<User | null> {
	const result = await pool.query<User>("SELECT * FROM users WHERE google_id = $1 LIMIT 1;", [
		googleID,
	]);
	return result.rows[0] || null;
}

async function createUser(
	email: string,
	hashedPassword: string | null,
	displayName: string,
	googleID: string | null,
): Promise<AuthUserResponse> {
	const result = await pool.query<AuthUserResponse>(
		`
	INSERT INTO users (email, hashed_password, display_name, google_id)
	VALUES ($1, $2, $3, $4)
	RETURNING id, email, display_name, is_active, user_role, avatar_url
	`,
		[email, hashedPassword, displayName, googleID],
	);
	return result.rows[0];
}

async function updateAvatar(avatarUrl: string, userId: string): Promise<AuthUserResponse> {
	const result = await pool.query<AuthUserResponse>(
		`
	UPDATE users SET
	avatar_url = $1
	where id = $2
	RETURNING id, email, display_name, is_active, user_role, avatar_url
	`,
		[avatarUrl, userId],
	);
	return result.rows[0];
}

async function updateRefreshToken(refreshToken: string, userId: string): Promise<void> {
	await pool.query("UPDATE users SET refresh_token = $1 WHERE id = $2", [refreshToken, userId]);
}

async function removeRefreshToken(refreshToken: string): Promise<void> {
	await pool.query("UPDATE users SET refresh_token = NULL WHERE refresh_token = $1", [
		refreshToken,
	]);
}

async function getUserByRefreshToken(
	refreshToken: string,
): Promise<Pick<User, "id" | "is_active" | "email" | "user_role"> | null> {
	const result = await pool.query<Pick<User, "id" | "is_active" | "email" | "user_role">>(
		`SELECT id, is_active, email, user_role FROM users WHERE refresh_token = $1;`,
		[refreshToken],
	);
	return result.rows[0] || null;
}

export {
	findUserByEmail,
	createUser,
	updateRefreshToken,
	removeRefreshToken,
	getUserByRefreshToken,
	findUserByGoogleID,
	updateAvatar,
};
