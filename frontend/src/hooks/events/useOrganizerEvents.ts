import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { ResultTypes } from "@/components/layout/dashboard/events/DataTable";
import {
	deleteEvent,
	fetchOrganizerEvents,
	PublishEvent,
	submitEvent,
	UnpublishEvent,
} from "@/services/eventService";
import type { EventStatus, OrganizerEvent } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export const useOrganizerEvents = () => {
	const { t } = useTranslation();
	const [events, setEvents] = useState<OrganizerEvent[]>([]);
	const [resultsStatus, setResultsStatus] = useState<ResultTypes>("loading");
	const [loadAttempt, setLoadAttempt] = useState(0);
	const [loading, setLoading] = useState<string | null>(null);
	const [loadFailure, setLoadFailure] = useState<{ cause: unknown } | null>(null);
	const [actionFailure, setActionFailure] = useState<{
		cause: unknown;
		fallbackKey: string;
	} | null>(null);
	const clearActionError = () => setActionFailure(null);
	const [eventToDelete, setEventToDelete] = useState<OrganizerEvent | null>(null);
	const [isDeleting, setIsDeleting] = useState(false);

	useEffect(() => {
		let ignore = false;

		const loadEvents = async () => {
			try {
				const data = await fetchOrganizerEvents();
				if (!ignore) {
					setEvents(data);
					setResultsStatus(data.length === 0 ? "empty" : "results");
				}
			} catch (error) {
				if (!ignore) {
					setLoadFailure({ cause: error });
					setResultsStatus("error");
				}
			}
		};
		void loadEvents();

		return () => {
			ignore = true;
		};
	}, [loadAttempt]);

	const refetch = () => {
		setLoadFailure(null);
		setResultsStatus("loading");
		setLoadAttempt((previous) => previous + 1);
	};

	const handleSubmit = async (eventId: string) => {
		try {
			clearActionError();
			setLoading(eventId);
			await submitEvent(eventId);
			setEvents((prevEvents) =>
				prevEvents.map((event) =>
					event.id === eventId
						? { ...event, event_status: "pending" as EventStatus }
						: event,
				),
			);
		} catch (err) {
			setActionFailure({ cause: err, fallbackKey: "MyEvents.errorSubmit" });
		} finally {
			setLoading(null);
		}
	};

	const handlePublish = async (eventId: string) => {
		try {
			clearActionError();
			setLoading(eventId);
			await PublishEvent(eventId);
			setEvents((prevEvents) =>
				prevEvents.map((event) =>
					event.id === eventId
						? { ...event, event_status: "published" as EventStatus }
						: event,
				),
			);
		} catch (err) {
			setActionFailure({ cause: err, fallbackKey: "MyEvents.errorPublish" });
		} finally {
			setLoading(null);
		}
	};

	const handleUnpublish = async (eventId: string) => {
		try {
			clearActionError();
			setLoading(eventId);
			await UnpublishEvent(eventId);
			setEvents((prevEvents) =>
				prevEvents.map((event) =>
					event.id === eventId
						? { ...event, event_status: "draft" as EventStatus }
						: event,
				),
			);
		} catch (err) {
			setActionFailure({ cause: err, fallbackKey: "MyEvents.errorUnpublish" });
		} finally {
			setLoading(null);
		}
	};

	const handleDelete = async (eventId: string) => {
		try {
			clearActionError();
			setIsDeleting(true);
			await deleteEvent(eventId);
			setEvents((prevEvents) => prevEvents.filter((event) => event.id !== eventId));
			setEventToDelete(null);
		} catch (err) {
			setActionFailure({ cause: err, fallbackKey: "MyEvents.errorDelete" });
		} finally {
			setIsDeleting(false);
		}
	};

	return {
		events,
		setEvents,
		refetch,
		resultsStatus,
		loading,
		error: loadFailure
			? t(getApiErrorMessage(loadFailure.cause, "DataTable.errorLoadFailed"))
			: null,
		actionError: actionFailure
			? t(getApiErrorMessage(actionFailure.cause, actionFailure.fallbackKey))
			: null,
		clearActionError,
		eventToDelete,
		setEventToDelete,
		isDeleting,
		handleSubmit,
		handlePublish,
		handleUnpublish,
		handleDelete,
	};
};

export default useOrganizerEvents;
