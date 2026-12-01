export type TicketStatus = "active" | "used" | "cancelled";

export interface OrganizerTicket {
	id: string;
	user_id: string;
	event_id: string;
	first_name: string;
	last_name: string;
	email: string;
	phone_number: string | null;
	ticket_code: string;
	qr_code_url: string | null;
	status: TicketStatus;
	checked_in_at: string | null;
	cancelled_at: string | null;
	created_at: string;
	updated_at: string;
}
