import { useEffect, useState } from "react";
import { fetchEventById } from "@/services/eventService";
import type { Event } from "@/types";

export const useEventDetails = (id: string | undefined) => {
	const [event, setEvent] = useState<Event | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;

		if (!id) {
			setError("Missing event ID.");
			setLoading(false);
			return;
		}

		const loadEvent = async () => {
			try {
				const data = await fetchEventById(id);

				if (active) setEvent(data);
			} catch {
				if (active) setError("Failed to load event.");
			}
			if (active) setLoading(false);
		};
		loadEvent();

		return () => {
			active = false;
		};
	}, [id]);
	return { event, loading, error };
};

export default useEventDetails;
