import { useEffect, useState } from "react";
import i18n from "@/i18n";
import { fetchEvents } from "@/services/eventService";
import { getApiErrorMessage } from "@/utils/apiError";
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
				if (active) {
					setEvents(data);
				}
			} catch (error) {
				if (!active) {
					return;
				}
				setError(getApiErrorMessage(error, i18n.t("UseEvents.error")));
			}
			if (active) {
				setLoading(false);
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
