import { useEffect, useState } from "react";
import type { ResultTypes } from "@/components/layout/dashboard/events/DataTable";
import { fetchOrganizerEvents } from "@/services/eventService";
import type { OrganizerEvent } from "@/types";

export const useOrganizerEvents = () => {
	const [events, setEvents] = useState<OrganizerEvent[]>([]);
	const [resultsStatus, setResultsStatus] = useState<ResultTypes>("loading");

	useEffect(() => {
		const loadEvents = async () => {
			try {
				setResultsStatus("loading");
				const data = await fetchOrganizerEvents();
				setEvents(data);
				setResultsStatus(data.length === 0 ? "empty" : "results");
			} catch {
				setResultsStatus("error");
			}
		};
		loadEvents();
	}, []);

	return { events, setEvents, resultsStatus };
};

export default useOrganizerEvents;
