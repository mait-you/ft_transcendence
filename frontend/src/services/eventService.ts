import type { ApiSuccessResponse, Event, OrganizerEvent } from "@/types";

import api from "./api";

type EventResponse = ApiSuccessResponse<Event>;

const fetchEventById = async (id: string): Promise<Event> => {
	const response = await api.get<EventResponse>(`/api/events/${id}`);

	return response.data.data;
};

type EventsResponse = ApiSuccessResponse<Event[]>;

const fetchEvents = async (): Promise<Event[]> => {
	const response = await api.get<EventsResponse>("/api/events");

	return response.data.data;
};

type organizerEventsResponse = ApiSuccessResponse<OrganizerEvent[]>;

const fetchOrganizerEvents = async (): Promise<OrganizerEvent[]> => {
	const response = await api.get<organizerEventsResponse>("/api/events/organizer?limit=3");

	return response.data.data;
};
export { fetchEventById, fetchEvents, fetchOrganizerEvents };
