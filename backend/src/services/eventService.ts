import pool from "../config/db.js";
import { prisma } from "../config/prisma.js"
import type { EventStatus, Event, EventWithDetails, CreateEventParams } from "../types/event.types.js";

async function fetchAllEvents(): Promise<EventWithDetails[]> {
	const events = await prisma.events.findMany({
		where: {
			is_published: true,
			event_status: "published",
		},
		select: {
			id: true,
			title: true,
			event_desc: true,
			cover_image: true,
			event_date: true,
			event_location: true,
			price: true,
			is_published: true,
			categories: {
				select: {
					categorie_name: true,
				},
			},
			users: {
				select: {
					display_name: true,
					avatar_url: true,
					email: true,
				},
			},
		},
	});
	return events.map((e) => ({
		id: e.id,
		title: e.title,
		event_desc: e.event_desc,
		cover_image: e.cover_image,
		event_date: e.event_date,
		event_location: e.event_location,
		price: e.price.toString(),
		is_published: e.is_published,
		categorie_name: e.categories?.categorie_name ?? null,
		organizer_name: e.users?.display_name,
		organizer_avatar: e.users?.avatar_url,
		organizer_email: e.users?.email,
	}));
}

async function fetchEventById(id: string): Promise<EventWithDetails | null> {
	const result = await pool.query<EventWithDetails>(
		`SELECT
		events.id,
		events.title,
		events.event_desc,
		events.cover_image,
		events.event_date,
		events.event_location,
		events.price,
		events.is_published,
		events.event_status,
		events.organizer_id,
		categories.categorie_name,
		users.display_name AS organizer_name,
		users.avatar_url AS organizer_avatar,
		users.email AS organizer_email
		FROM events
		LEFT JOIN categories ON events.category_id = categories.id
		LEFT JOIN users ON events.organizer_id = users.id
		WHERE events.id = $1;`, [id]
	);
	return result.rows[0] || null;
}

async function createEventRecord({
	title,
	eventDesc = null,
	coverImage = null,
	eventDate,
	eventLocation,
	eventCapacity,
	price = 0.00,
	isPublished = false,
	categoryId = null,
	organizerId
}: CreateEventParams): Promise<Event> {
	const result = await pool.query<Event>(
		`INSERT INTO events (
			title, event_desc, cover_image, event_date, 
			event_location, event_capacity, price, 
			is_published, category_id, organizer_id
		) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
		RETURNING *;`,
		[
			title, eventDesc, coverImage, eventDate,
			eventLocation, eventCapacity, price,
			isPublished, categoryId, organizerId
		]
	);
	return result.rows[0];
}

function buildUpdateEventQuery(id: string, data: Record<string, any>) {
	const COLUMN_MAP: Record<string, string>= {
		title: "title",
		eventDesc: "event_desc",
		coverImage: "cover_image",
		eventDate: "event_date",
		eventLocation: "event_location",
		eventCapacity: "event_capacity",
		price: "price",
		isPublished: "is_published",
		categoryId: "category_id"
	};
	const keys = Object.keys(data);
	const setClause = keys.map((key, index) => {
		const column = COLUMN_MAP[key];
		return `${column} = $${index + 1}`;
	});
	setClause.push("updated_at = CURRENT_TIMESTAMP");
	const setSql = setClause.join(", ");
	const idPlaceholder = `$${keys.length + 1}`;
	const query = `UPDATE events SET ${setSql} WHERE id = ${idPlaceholder} RETURNING *;`;
	const values = [...Object.values(data), id];
	return { query, values };
}

async function updateEventRecord(query: string, values: any[]): Promise<Event | null> {
	const result = await pool.query<Event>(query, values);
	return result.rows[0] || null;
}

async function deleteEventRecord(id: string): Promise<{ id: string } | null> {
	const result = await pool.query<{ id: string }>(
		"DELETE FROM events WHERE id = $1 RETURNING id;",
		[id]
	);
	return result.rows[0] || null;
}

async function submitEventRecord(id: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'pending',
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status IN ('draft', 'rejected')
		RETURNING *;
		`, [id]);
	return result.rows[0] || null;
}

async function publishEventRecord(id: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'published',
		is_published = true,
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status = 'approved'
		RETURNING *;
		`, [id]);
	return result.rows[0] || null;
}

async function unpublishEventRecord(id: string): Promise<Event | null> {
	const result = await pool.query<Event>(
		`UPDATE events
		SET event_status = 'draft',
		is_published = false,
		updated_at = CURRENT_TIMESTAMP
		WHERE id = $1 AND event_status = 'published'
		RETURNING *;
		`, [id]);
	return result.rows[0] || null;
}

async function autoCompleteEvent(): Promise<number> {
	const result = await pool.query(
		`UPDATE events
		SET event_status = 'completed',
		is_published = false,
		updated_at = CURRENT_TIMESTAMP
		WHERE event_status = 'published' AND event_date::date < CURRENT_DATE
		RETURNING id;`
	);
	return result.rowCount ?? 0;
}

export {
	fetchAllEvents,
	fetchEventById,
	createEventRecord,
	buildUpdateEventQuery,
	updateEventRecord,
	deleteEventRecord,
	submitEventRecord,
	publishEventRecord,
	unpublishEventRecord,
	autoCompleteEvent,
};
