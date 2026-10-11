import { useEffect, useState } from "react";
import { fetchEventById } from "@/services/eventService";
import type { Event } from "@/types";
import { isAxiosError } from "axios";

interface EventResult {
	id: string;
	event: Event | null;
	error: string | null;
}

export const useEventDetails = (id: string | undefined) => {
	const [result, setResult] = useState<EventResult | null>(null);

	useEffect(() => {
		if (!id) return;

		let active = true;
		const loadEvent = async () => {
			try {
				const event = await fetchEventById(id);
				if (active) setResult({ id, event, error: null });
			} catch (error) {
				if (!active) return;
				let message = "Failed to load event.";
				if (isAxiosError(error)) {
					if (error.response?.status === 400) {
						message = "Invalid event ID.";
					} else if (error.response?.status === 404) {
						message = "Event not found.";
					}
				}
				setResult({ id, event: null, error: message });
			}
		};

		loadEvent();
		return () => {
			active = false;
		};
	}, [id]);
	if (!id) {
		return { event: null, loading: false, error: "Missing event ID." };
	}
	if (!result || result.id !== id) {
		return { event: null, loading: true, error: null };
	}
	return {
		event: result.event,
		loading: false,
		error: result.error,
	};
};

export default useEventDetails;
