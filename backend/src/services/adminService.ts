import pool from "../config/db.js";
import type { UserRole } from "../types/auth.types.js";
import type { User } from "../types/user.types.js";
import type { Event, EventStatus } from "../types/event.types.js";

export type AdminUserView = Omit<User, "hashed_password" | "refresh_token">;

export type AdminUserDetail = AdminUserView & {
	total_events_created: string | number;
};

export interface AdminUserQueryParams {
	page: number;
	limit: number;
	role?: UserRole;
	search?: string;
}

const ADMIN_USER_COLUMNS = `
	id, google_id, email, display_name, avatar_url, bio,
	user_lang, user_role, is_active, created_at, updated_at
`;

async function adminFetchAllUsers({
	page,
	limit,
	role,
	search,
}: AdminUserQueryParams): Promise<{ users: AdminUserView[]; totalUsers: number }> {
	const offset = (page - 1) * limit;
	const conditions = [];
	const values = [];

	if (role) {
		values.push(role);
		conditions.push(`user_role = $${values.length}`);
	}
	if (search) {
		const escaped = search.replace(/%/g, "\\%").replace(/_/g, "\\_");
		values.push(`%${escaped}%`);
		conditions.push(`display_name ILIKE $${values.length} ESCAPE '\\'`);
	}
	let WhereClause = "";
	if (conditions.length > 0) {
		WhereClause = `WHERE ${conditions.join(" AND ")}`;
	}
	const countValue = [...values];
	values.push(limit);
	const limitPlaceholder = `$${values.length}`;

	values.push(offset);
	const offsetPlaceholder = `$${values.length}`;

	const query = `SELECT ${ADMIN_USER_COLUMNS} FROM users
	${WhereClause} ORDER BY created_at DESC LIMIT ${limitPlaceholder} OFFSET ${offsetPlaceholder};`;
	const result = await pool.query(query, values);
	const countResult = await pool.query(`SELECT COUNT(*) FROM users ${WhereClause};`, countValue);
	const total = parseInt(countResult.rows[0]?.count ?? "0", 10);
	return { users: result.rows, totalUsers: total };
}

async function adminFetchUserById(id: string): Promise<AdminUserDetail | null> {
	const result = await pool.query<AdminUserDetail>(
		`SELECT ${ADMIN_USER_COLUMNS},
		(SELECT COUNT(*) FROM events WHERE organizer_id = $1) AS total_events_created
		FROM users WHERE id = $1;`,
		[id],
	);
	return result.rows[0] || null;
}

async function updateUserRole(id: string, role: UserRole): Promise<AdminUserView | null> {
	const result = await pool.query<AdminUserView>(
		`UPDATE users
		SET user_role = $1, updated_at = CURRENT_TIMESTAMP
		WHERE id = $2
		RETURNING ${ADMIN_USER_COLUMNS};`,
		[role, id],
	);
	return result.rows[0] || null;
}

async function updateUserStatus(id: string, status: boolean): Promise<AdminUserView | null> {
	let result;
	if (status === false) {
		result = await pool.query<AdminUserView>(
			`UPDATE users
			SET is_active = $1, updated_at = CURRENT_TIMESTAMP, refresh_token = NULL
			WHERE id = $2
			RETURNING ${ADMIN_USER_COLUMNS};`,
			[status, id],
		);
	} else {
		result = await pool.query<AdminUserView>(
			`UPDATE users
			SET is_active = $1, updated_at = CURRENT_TIMESTAMP
			WHERE id = $2
			RETURNING ${ADMIN_USER_COLUMNS};`,
			[status, id],
		);
	}
	return result.rows[0] || null;
}

// Admin Event Management and Moderation

export interface AdminEventDetail extends Event {
	category_name: string | null;
	organizer_id: string;
	organizer_name: string;
	organizer_email: string;
}

export interface AdminEventQueryParams {
	page: number;
	limit: number;
	status?: EventStatus;
	search?: string;
}

const ADMIN_EVENT_COLUMNS = `
	e.id, e.title, e.event_desc, e.cover_image, e.event_date,
	e.event_location, e.event_capacity, e.price, e.is_published,
	e.event_status, e.rejection_reason, e.created_at, e.updated_at
`;

async function adminFetchAllEvents({
	page,
	limit,
	status,
	search,
}: AdminEventQueryParams): Promise<{ events: AdminEventDetail[]; totalEvents: number }> {
	const offset = (page - 1) * limit;
	const conditions: string[] = [];
	const values: unknown[] = [];

	if (status) {
		values.push(status);
		conditions.push(`event_status = $${values.length}`);
	}
	if (search) {
		const escaped = search.replace(/%/g, "\\%").replace(/_/g, "\\_");
		values.push(`%${escaped}%`);
		conditions.push(`title ILIKE $${values.length} ESCAPE '\\'`);
	}
	let WhereClause = "";
	if (conditions.length > 0) {
		WhereClause = `WHERE ${conditions.join(" AND ")}`;
	}
	const countValue = [...values];
	values.push(limit);
	const limitPlaceholder = `$${values.length}`;

	values.push(offset);
	const offsetPlaceholder = `$${values.length}`;

	const query = `
		SELECT ${ADMIN_EVENT_COLUMNS}, c.categorie_name AS category_name,
		u.id AS organizer_id, u.display_name AS organizer_name, u.email AS organizer_email
		FROM events e
		LEFT JOIN categories c ON e.category_id = c.id
		LEFT JOIN users u ON e.organizer_id = u.id
		${WhereClause} ORDER BY e.created_at DESC
		LIMIT ${limitPlaceholder}
		OFFSET ${offsetPlaceholder};
	`;
	const result = await pool.query<AdminEventDetail>(query, values);
	const countResult = await pool.query<{ count: string }>(
		`SELECT COUNT(*) FROM events ${WhereClause};`,
		countValue,
	);
	const total = parseInt(countResult.rows[0]?.count ?? "0", 10);
	return { events: result.rows, totalEvents: total };
}

async function adminFetchEventById(id: string): Promise<AdminEventDetail | null> {
	const result = await pool.query<AdminEventDetail>(
		`SELECT ${ADMIN_EVENT_COLUMNS}, c.categorie_name AS category_name,
		u.id AS organizer_id, u.display_name AS organizer_name, u.email AS organizer_email
		FROM events e
		LEFT JOIN categories c ON e.category_id = c.id
		LEFT JOIN users u ON e.organizer_id = u.id
		WHERE e.id = $1;`,
		[id],
	);
	return result.rows[0] || null;
}

async function adminApproveEventById(id: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'approved',
		rejection_reason = NULL,
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status = 'pending'
		RETURNING *;`,
		[id],
	);
	return result.rows[0] || null;
}

async function adminRejectEventById(id: string, reason: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'rejected',
		rejection_reason = $2,
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status = 'pending'
		RETURNING *;`,
		[id, reason],
	);
	return result.rows[0] || null;
}

async function adminSuspendEventById(id: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'suspended',
		is_published = false,
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status IN ('approved', 'published')
		RETURNING *;`,
		[id],
	);
	return result.rows[0] || null;
}

async function adminRestoreEventById(id: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'approved',
		rejection_reason = NULL,
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status IN ('suspended', 'rejected')
		RETURNING *;`,
		[id],
	);
	return result.rows[0] || null;
}

async function adminDeleteById(id: string): Promise<{ id: string } | null> {
	const result = await pool.query<{ id: string }>(
		`DELETE FROM events WHERE id = $1 RETURNING id;`,
		[id],
	);
	return result.rows[0] || null;
}

export {
	adminFetchAllUsers,
	adminFetchUserById,
	updateUserRole,
	updateUserStatus,
	adminFetchAllEvents,
	adminFetchEventById,
	adminApproveEventById,
	adminRejectEventById,
	adminSuspendEventById,
	adminRestoreEventById,
	adminDeleteById,
};
