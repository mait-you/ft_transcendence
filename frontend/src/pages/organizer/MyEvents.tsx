import { Tabs, Pagination, Alert, Button } from "@/components/ui";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	deleteEvent,
	fetchOrganizerEvents,
	PublishEvent,
	submitEvent,
	UnpublishEvent,
} from "@/services/eventService";
import type { OrganizerEvent, EventStatus } from "@/types";
import axios from "axios";
import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import { DataToolbar, type SortOption } from "@/components/layout/dashboard/DataToolbar";
import { DeleteModal } from "@/components/layout/dashboard/DeleteModal";
import { DataTable, type ResultTypes } from "@/components/layout/dashboard/DataTable";
import { ROUTES } from "@/constants";
import { LuPlus } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

export const MyEvents = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	const limit = 10;
	const [searchQuery, setSearchQuery] = useState("");
	const [events, setEvents] = useState<OrganizerEvent[]>([]);
	const [activeTab, setActiveTab] = useState("all");
	const [currentPage, setCurrentPage] = useState(1);
	const [resultsStatus, setResultsStatus] = useState<ResultTypes>("loading");
	const [sortBy, setSortBy] = useState<SortOption>("newest");
	const [loading, setLoading] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);
	const [eventToDelete, setEventToDelete] = useState<OrganizerEvent | null>(null);
	const [isDeleting, setIsDeleting] = useState(false);

	useEffect(() => {
		const loadEvents = async () => {
			try {
				setActionError(null);
				setResultsStatus("loading");
				const data = await fetchOrganizerEvents();
				setEvents(data);
				setResultsStatus(data.length === 0 ? "empty" : "results");
			} catch {
				setResultsStatus("error");
				setActionError(null);
			}
		};
		loadEvents();
	}, []);

	const handleSubmit = async (eventId: string) => {
		try {
			setActionError(null);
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
			if (axios.isAxiosError(err)) {
				setActionError(err.response?.data?.message || t("MyEvents.errorSubmit"));
			} else {
				setActionError(t("MyEvents.errorSubmit"));
			}
		} finally {
			setLoading(null);
		}
	};

	const handlePublish = async (eventId: string) => {
		try {
			setActionError(null);
			setLoading(eventId);
			await PublishEvent(eventId);
			setEvents((prevEvents) =>
				prevEvents.map((event) =>
					event.id === eventId
						? { ...event, event_status: "published" as EventStatus, is_published: true }
						: event,
				),
			);
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setActionError(err.response?.data?.message || t("MyEvents.errorPublish"));
			} else {
				setActionError(t("MyEvents.errorPublish"));
			}
		} finally {
			setLoading(null);
		}
	};

	const handleUnpublish = async (eventId: string) => {
		try {
			setActionError(null);
			setLoading(eventId);
			await UnpublishEvent(eventId);
			setEvents((prevEvents) =>
				prevEvents.map((event) =>
					event.id === eventId
						? { ...event, event_status: "draft" as EventStatus, is_published: false }
						: event,
				),
			);
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setActionError(err.response?.data?.message || t("MyEvents.errorUnpublish"));
			} else {
				setActionError(t("MyEvents.errorUnpublish"));
			}
		} finally {
			setLoading(null);
		}
	};

	const handleDelete = async (eventId: string) => {
		try {
			setActionError(null);
			setIsDeleting(true);
			await deleteEvent(eventId);
			setEvents((prevEvents) => prevEvents.filter((event) => event.id !== eventId));
			setEventToDelete(null);
		} catch (err) {
			if (axios.isAxiosError(err)) {
				setActionError(err.response?.data?.message || t("MyEvents.errorDelete"));
			} else {
				setActionError(t("MyEvents.errorDelete"));
			}
		} finally {
			setIsDeleting(false);
		}
	};

	const filteredEvents = events.filter((event) => {
		const matchTab = activeTab === "all" || event.event_status === activeTab;
		const matchSearch =
			searchQuery === "" ||
			event.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
		return matchTab && matchSearch;
	});

	const sortedEvents = filteredEvents.toSorted((a, b) => {
		if (sortBy === "date") {
			return new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
		}
		return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
	});

	const paginatedEvents = sortedEvents.slice((currentPage - 1) * limit, currentPage * limit);
	const totalPages = Math.ceil(filteredEvents.length / limit);

	const statusTabs = [
		{ id: "all", label: t("MyEvents.tabAll") },
		{ id: "draft", label: t("MyEvents.tabDraft") },
		{ id: "pending", label: t("MyEvents.tabPending") },
		{ id: "approved", label: t("MyEvents.tabApproved") },
		{ id: "published", label: t("MyEvents.tabPublished") },
		{ id: "rejected", label: t("MyEvents.tabRejected") },
		{ id: "suspended", label: t("MyEvents.tabSuspended") },
		{ id: "completed", label: t("MyEvents.tabCompleted") },
	];

	return (
		<>
			<PageHeader
				badge={t("MyEvents.workspaceBadge")}
				title={t("MyEvents.title")}
				subtitle={t("MyEvents.subtitle")}
				action={
					<Button
						variant="primary"
						size="md"
						onClick={() => navigate(ROUTES.DASHBOARD_CREATE_EVENT)}
					>
						<LuPlus className="size-4" aria-hidden="true" />
						{t("MyEvents.createButton")}
					</Button>
				}
			/>

			<DataToolbar
				searchQuery={searchQuery}
				onSearchChange={(value) => {
					setSearchQuery(value);
					setCurrentPage(1);
				}}
				sortBy={sortBy}
				onSortChange={(value) => {
					setSortBy(value);
					setCurrentPage(1);
				}}
			/>

			{actionError && (
				<Alert
					variant="danger"
					title={t("MyEvents.errorActionFailed")}
					onClose={() => setActionError(null)}
					className="mb-6"
				>
					{actionError}
				</Alert>
			)}

			<Tabs
				items={statusTabs}
				selectedKey={activeTab}
				onSelectionChange={(key) => {
					setActiveTab(String(key));
					setCurrentPage(1);
				}}
				variant="default"
				className="mb-8 md:max-w-160"
			/>

			<DataTable
				events={paginatedEvents}
				resultsStatus={resultsStatus}
				totalFilteredCount={filteredEvents.length}
				skeletonCount={limit}
				loading={loading}
				isDeleting={isDeleting}
				onSubmit={handleSubmit}
				onPublish={handlePublish}
				onUnpublish={handleUnpublish}
				onDelete={setEventToDelete}
			/>

			<Pagination
				page={currentPage}
				totalPages={totalPages}
				onPageChange={setCurrentPage}
				size="md"
				radius="md"
				variant="primary"
				className="mt-10 mx-auto"
			/>

			<DeleteModal
				event={eventToDelete}
				isDeleting={isDeleting}
				onClose={() => setEventToDelete(null)}
				onConfirm={(id) => {
					handleDelete(id);
					setCurrentPage(1);
				}}
			/>
		</>
	);
};

export default MyEvents;
