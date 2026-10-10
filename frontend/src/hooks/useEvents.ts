import { useEffect, useState } from "react";
import { fetchEvents } from "@/services/eventService";
import type { Event } from "@/types/event";

const useEvents = () => {
	const [events, setEvents] = useState<Event[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;

		const loadEvents = async () => {
			try {
				const data = await fetchEvents();

				if (active) setEvents(data);
			} catch {
				if (active) setError("Failed to load events.");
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
