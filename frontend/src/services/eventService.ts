import type { ApiSuccessResponse, Event, EventPage, EventPageMeta, EventQuery } from "@/types";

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

export { fetchEventById, fetchEventPage, fetchEvents };
