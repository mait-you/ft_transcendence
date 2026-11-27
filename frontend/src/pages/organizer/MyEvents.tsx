import { Tabs, Pagination, Alert } from "@/components/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { deleteEvent, PublishEvent, submitEvent, UnpublishEvent } from "@/services/eventService";
import { useOrganizerEvents } from "@/hooks/events/useOrganizerEvents";
import type { OrganizerEvent, EventStatus } from "@/types";
import axios from "axios";
import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import { DataToolbar, type SortOption } from "@/components/layout/dashboard/events/DataToolbar";
import { DeleteModal } from "@/components/layout/dashboard/events/DeleteModal";
import { DataTable } from "@/components/layout/dashboard/events/DataTable";

const VALID_STATUS_TABS = new Set([
	"all",
	"draft",
	"pending",
	"approved",
	"published",
	"rejected",
	"suspended",
	"completed",
]);

const isSortOption = (value: string | null): value is SortOption =>
	value === "newest" || value === "date";

export const MyEvents = () => {
	const { t } = useTranslation();
	const [searchParams] = useSearchParams();
	const limit = 10;
	const [searchQuery, setSearchQuery] = useState("");
	const { events, setEvents, resultsStatus } = useOrganizerEvents();
	const [activeTab, setActiveTab] = useState(() => {
		const statusParam = searchParams.get("status");
		return statusParam && VALID_STATUS_TABS.has(statusParam) ? statusParam : "all";
	});
	const [currentPage, setCurrentPage] = useState(1);
	const [sortBy, setSortBy] = useState<SortOption>(() => {
		const sortParam = searchParams.get("sort");
		return isSortOption(sortParam) ? sortParam : "newest";
	});
	const [loading, setLoading] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);
	const [eventToDelete, setEventToDelete] = useState<OrganizerEvent | null>(null);
	const [isDeleting, setIsDeleting] = useState(false);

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
			<PageHeader />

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
