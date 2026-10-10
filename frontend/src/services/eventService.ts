import api from "./api";
import type { Event } from "@/types/event";

interface EventsResponse {
	status: "success";
	data: Event[];
}

const fetchEvents = async (): Promise<Event[]> => {
	const response = await api.get<EventsResponse>("/api/events");

	return response.data.data;
};

export { fetchEvents };	
