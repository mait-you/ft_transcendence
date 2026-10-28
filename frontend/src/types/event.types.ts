export type EventStatus =
	"draft" | "pending" | "approved" | "published" | "rejected" | "suspended" | "completed";

interface Event {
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

export type { Event };
