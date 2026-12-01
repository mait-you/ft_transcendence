import type { ApiSuccessResponse, OrganizerTicket } from "@/types";

import api from "./api";

type OrganizerTicketsResponse = ApiSuccessResponse<OrganizerTicket[]>;

const fetchOrganizerTickets = async (): Promise<OrganizerTicket[]> => {
	const response = await api.get<OrganizerTicketsResponse>("/api/tickets/organizer");
	return response.data.data;
};

export { fetchOrganizerTickets };
