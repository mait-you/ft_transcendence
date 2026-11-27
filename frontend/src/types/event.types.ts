export type EventStatus =
	"draft" | "pending" | "approved" | "published" | "rejected" | "suspended" | "completed";

export interface Event {
	id: string;
	title: string;
	event_desc: string | null;
	cover_image: string | null;
	start_date: string;
	end_date: string;
	event_location: string | null;
	price: string;
	is_published: boolean;
	event_status?: EventStatus;
	organizer_id?: string;
	categories?: {
		categorie_name: string;
	} | null;
	users: {
		display_name: string;
		avatar_url: string | null;
		email: string;
	};
}

export interface OrganizerEvent {
	id: string;
	title: string;
	event_desc: string | null;
	cover_image: string | null;
	start_date: string;
	end_date: string;
	event_location: string | null;
	event_capacity: number | null;
	remaining_tickets: number | null;
	price: string;
	is_published: boolean;
	event_status: EventStatus;
	rejection_reason: string | null;
	organizer_id: string;
	category_id: string | null;
	created_at: string;
	updated_at: string;
	categories?: {
		categorie_name: string;
	} | null;
}

export interface CreateEventInput {
	title: string;
	eventDesc?: string | null;
	coverImage?: string | null;
	startDate: string;
	endDate: string;
	eventLocation: string;
	eventCapacity?: number | null;
	price?: number;
	categoryId?: string | null;
}
