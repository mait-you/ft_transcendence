import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { fetchEvents } from "@/services/eventService";
import type { Event } from "@/types";

export const useEvents = () => {
	const [events, setEvents] = useState<Event[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;

		const loadEvents = async () => {
			try {
				const data = await fetchEvents();
				if (active) setEvents(data);
			} catch (error) {
				if (!active) return;
				let message = "Failed to load events.";
				if (isAxiosError(error)) {
					if (error.response?.status === 400) {
						message = "Invalid events request.";
					} else if (error.response?.status === 404) {
						message = "Events endpoint not found.";
					}
				}

				setError(message);
			} finally {
				if (active) setLoading(false);
			}
		};

		loadEvents();

		return () => {
			active = false;
		};
	}, []);

	return { events, loading, error };
};

export default useEvents;
