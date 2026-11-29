import type { ApiSuccessResponse, Event, OrganizerEvent, CreateEventInput } from "@/types";

import api from "./api";

type EventResponse = ApiSuccessResponse<Event>;

const createEvent = async (data: CreateEventInput): Promise<Event> => {
	const response = await api.post<EventResponse>("/api/events", data);
	return response.data.data;
};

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

const uploadEventCover = async (file: File): Promise<string> => {
	const formData = new FormData();
	formData.append("image", file);

	const response = await api.post<ApiSuccessResponse<{ url: string }>>(
		"/api/events/upload-cover",
		formData,
	);
	return response.data.data.url;
};

export {
	createEvent,
	fetchEventById,
	fetchEvents,
	fetchOrganizerEvents,
	submitEvent,
	PublishEvent,
	UnpublishEvent,
	deleteEvent,
	uploadEventCover,
};
