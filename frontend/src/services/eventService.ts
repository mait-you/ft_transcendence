import type {
	ApiSuccessResponse,
	Event,
	EventPage,
	EventPageMeta,
	EventQuery,
	OrganizerEvent,
} from "@/types";

import api from "./api";

type EventResponse = ApiSuccessResponse<Event>;
type EventPageResponse = ApiSuccessResponse<Event[]> & { meta?: EventPageMeta };

const defaultMeta: EventPageMeta = {
	page: 1,
	limit: 12,
	totalPages: 0,
	totalItems: 0,
};

const fetchEventById = async (id: string): Promise<Event> => {
	const response = await api.get<EventResponse>(`/api/events/${id}`);
	return response.data.data;
};

const fetchEventPage = async (query: EventQuery = {}, signal?: AbortSignal): Promise<EventPage> => {
	const response = await api.get<EventPageResponse>("/api/events", { params: query, signal });

	return {
		events: response.data.data,
		meta: response.data.meta ?? defaultMeta,
	};
};

const fetchEvents = async (): Promise<Event[]> => {
	const { events } = await fetchEventPage({ limit: 50, sort: "created_at:desc" });

	return events;
};

type organizerEventsResponse = ApiSuccessResponse<OrganizerEvent[]>;

const fetchOrganizerEvents = async (): Promise<OrganizerEvent[]> => {
	const response = await api.get<organizerEventsResponse>("/api/events/organizer");
	return response.data.data;
};

const submitEvent = async (id: string): Promise<Event> => {
	const response = await api.patch<EventResponse>(`/api/events/${id}/submit`);
	return response.data.data;
};

const PublishEvent = async (id: string): Promise<Event> => {
	const response = await api.patch<EventResponse>(`/api/events/${id}/publish`);
	return response.data.data;
};

const UnpublishEvent = async (id: string): Promise<Event> => {
	const response = await api.patch<EventResponse>(`/api/events/${id}/unpublish`);
	return response.data.data;
};

const deleteEvent = async (id: string): Promise<void> => {
	await api.delete(`/api/events/${id}`);
};

export {
	fetchEventById,
	fetchEventPage,
	fetchEvents,
	fetchOrganizerEvents,
	submitEvent,
	PublishEvent,
	UnpublishEvent,
	deleteEvent,
};
