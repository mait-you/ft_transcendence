import { useEffect, useState } from "react";
import i18n from "@/i18n";
import { fetchEventById } from "@/services/eventService";
import { getApiErrorMessage } from "@/utils/apiError";
import type { Event } from "@/types";

export const useEventDetails = (id: string | undefined) => {
	const [event, setEvent] = useState<Event | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [loadedId, setLoadedId] = useState<string | null>(null);

	useEffect(() => {
		if (!id) {
			return;
		}
		let active = true;

		const loadEvent = async () => {
			try {
				const data = await fetchEventById(id);

				if (active) {
					setEvent(data);
					setError(null);
				}
			} catch (error) {
				if (!active) {
					return;
				}
				setEvent(null);
				setError(getApiErrorMessage(error, i18n.t("UseEventDetails.loadError")));
			}

			if (active) {
				setLoadedId(id);
				setLoading(false);
			}
		};

		loadEvent();

		return () => {
			active = false;
		};
	}, [id]);

	if (!id) {
		return { event: null, loading: false, error: i18n.t("UseEventDetails.missingId") };
	}

	if (loadedId !== id) {
		return { event: null, loading: true, error: null };
	}

	return { event, loading, error };
};

export default useEventDetails;
