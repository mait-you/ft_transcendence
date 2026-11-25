import { Button, SearchField, Tabs, Pagination, Chip, ResultsState, Alert } from "@/components/ui";
import { LuPlus, LuChevronDown, LuTrash2 } from "react-icons/lu";
import { Dropdown, Table, Modal } from "@heroui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants";
import {
	deleteEvent,
	fetchOrganizerEvents,
	PublishEvent,
	submitEvent,
	UnpublishEvent,
} from "@/services/eventService";
import type { OrganizerEvent, EventStatus } from "@/types";
import axios from "axios";
import { formatDate } from "@/utils/formatDate";
import { useLanguage } from "@/hooks/language/useLanguage";

type colorType = "default" | "primary" | "success" | "warning" | "danger";
type ResultTypes = "results" | "loading" | "error" | "empty";

type SortOption = "newest" | "date";

const statusMap: Record<EventStatus, colorType> = {
	published: "success",
	approved: "primary",
	pending: "warning",
	rejected: "danger",
	suspended: "danger",
	completed: "default",
	draft: "default",
};

export const MyEvents = () => {
	const { t } = useTranslation();
	const limit = 4;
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
	const navigate = useNavigate();
	const { language } = useLanguage();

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
				setActionError(err.response?.data.message);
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
				setActionError(err.response?.data.message || t("MyEvents.errorPublish"));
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
				setActionError(err.response?.data?.message);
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
				setActionError(err.response?.data?.message);
			} else {
				setActionError(t("MyEvents.errorDelete"));
			}
		} finally {
			setIsDeleting(false);
		}
	};

	const getStatusLabel = (status: EventStatus) => {
		switch (status) {
			case "draft":
				return t("MyEvents.statusDraft");
			case "pending":
				return t("MyEvents.statusPending");
			case "approved":
				return t("MyEvents.statusApproved");
			case "published":
				return t("MyEvents.statusPublished");
			case "rejected":
				return t("MyEvents.statusRejected");
			case "suspended":
				return t("MyEvents.statusSuspended");
			case "completed":
				return t("MyEvents.statusCompleted");
		}
	};

	const renderActionButtons = (event: OrganizerEvent) => {
		switch (event.event_status) {
			case "draft":
				return (
					<div className="flex items-center gap-2">
						<Button
							variant="secondary"
							size="sm"
							onClick={() => navigate(`/dashboard/events/${event.id}/edit`)}
						>
							{t("MyEvents.actionEdit")}
						</Button>
						<Button
							variant="primary"
							size="sm"
							isPending={loading === event.id}
							isDisabled={loading !== null}
							onClick={() => handleSubmit(event.id)}
						>
							{loading === event.id
								? t("MyEvents.actionSubmitting")
								: t("MyEvents.actionSubmit")}
						</Button>
						<Button
							variant="danger-soft"
							size="sm"
							isIconOnly
							aria-label={`${t("MyEvents.actionDeleteEvent")}: ${event.title}`}
							isDisabled={isDeleting}
							onClick={() => setEventToDelete(event)}
						>
							<LuTrash2 className="size-4" aria-hidden="true" />
						</Button>
					</div>
				);
			case "pending":
				return (
					<div className="flex items-center gap-2">
						<Button
							variant="ghost-soft"
							size="sm"
							onClick={() => navigate(`/events/${event.id}`)}
						>
							{t("MyEvents.actionView")}
						</Button>
					</div>
				);
			case "approved":
				return (
					<div className="flex items-center gap-2">
						<Button
							variant="secondary"
							size="sm"
							onClick={() => navigate(`/dashboard/events/${event.id}/edit`)}
						>
							{t("MyEvents.actionEdit")}
						</Button>
						<Button
							variant="primary"
							size="sm"
							isPending={loading === event.id}
							isDisabled={loading !== null}
							onClick={() => handlePublish(event.id)}
						>
							{loading === event.id
								? t("MyEvents.actionPublishing")
								: t("MyEvents.actionPublish")}
						</Button>
						<Button
							variant="danger-soft"
							size="sm"
							isIconOnly
							aria-label={`${t("MyEvents.actionDeleteEvent")}: ${event.title}`}
							isDisabled={isDeleting}
							onClick={() => setEventToDelete(event)}
						>
							<LuTrash2 className="size-4" aria-hidden="true" />
						</Button>
					</div>
				);
			case "published":
				return (
					<div className="flex items-center gap-2">
						<Button
							variant="ghost-soft"
							size="sm"
							onClick={() => navigate(`/events/${event.id}`)}
						>
							{t("MyEvents.actionView")}
						</Button>
						<Button
							variant="primary"
							size="sm"
							isPending={loading === event.id}
							isDisabled={loading !== null}
							onClick={() => handleUnpublish(event.id)}
						>
							{loading === event.id
								? t("MyEvents.actionUnpublishing")
								: t("MyEvents.actionUnpublish")}
						</Button>
					</div>
				);
			case "rejected":
				return (
					<div className="flex items-center gap-2">
						<Button
							variant="secondary"
							size="sm"
							onClick={() => navigate(`/dashboard/events/${event.id}/edit`)}
						>
							{t("MyEvents.actionEdit")}
						</Button>
						<Button
							variant="primary"
							size="sm"
							isPending={loading === event.id}
							isDisabled={loading !== null}
							onClick={() => handleSubmit(event.id)}
						>
							{loading === event.id
								? t("MyEvents.actionSubmitting")
								: t("MyEvents.actionSubmit")}
						</Button>
						<Button
							variant="danger-soft"
							size="sm"
							isIconOnly
							aria-label={`${t("MyEvents.actionDeleteEvent")}: ${event.title}`}
							isDisabled={isDeleting}
							onClick={() => setEventToDelete(event)}
						>
							<LuTrash2 className="size-4" aria-hidden="true" />
						</Button>
					</div>
				);
			default:
				return (
					<div className="flex items-center gap-2">
						<Button
							variant="ghost-soft"
							size="sm"
							onClick={() => navigate(`/events/${event.id}`)}
						>
							{t("MyEvents.actionView")}
						</Button>
					</div>
				);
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

	const formatTickets = (remaining: number | null, capacity: number | null) => {
		if (capacity === null || capacity === undefined) {
			return t("MyEvents.tableUnlimited");
		}
		return `${remaining ?? 0} / ${capacity}`;
	};

	return (
		<>
			{/* 1- header */}
			<div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-10">
				<div>
					<span className="text-xs font-medium text-primary uppercase tracking-wider">
						{t("MyEvents.workspaceBadge")}
					</span>
					<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
						{t("MyEvents.title")}
					</h1>
					<p className="text-tertiary">{t("MyEvents.subtitle")}</p>
				</div>
				<Button
					variant="primary"
					size="md"
					onClick={() => navigate(ROUTES.DASHBOARD_CREATE_EVENT)}
				>
					<LuPlus className="size-4" aria-hidden="true" />
					{t("MyEvents.createButton")}
				</Button>
			</div>

			<div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-6 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-sm">
				{/* Search Input */}
				<SearchField
					aria-label={t("MyEvents.searchAria")}
					placeholder={t("MyEvents.searchPlaceholder")}
					value={searchQuery}
					onChange={(value) => {
						setSearchQuery(value);
						setCurrentPage(1);
					}}
					variant="primary"
					fullWidth
					size="lg"
				/>

				{/* Sort Dropdown */}
				<div className="flex items-center gap-2">
					<span className="text-xs font-medium text-tertiary hidden sm:inline-block whitespace-nowrap">
						{t("MyEvents.sortBy")}
					</span>
					<Dropdown>
						<Button
							aria-label={t("MyEvents.sortAria")}
							variant="secondary"
							size="lg"
							className="inline-flex items-center justify-between gap-2 text-sm font-medium"
						>
							<span>
								{sortBy === "newest"
									? t("MyEvents.sortNewest")
									: t("MyEvents.sortDate")}
							</span>
							<LuChevronDown className="size-4 text-tertiary" aria-hidden="true" />
						</Button>

						<Dropdown.Popover className="min-w-44 rounded-xl border-thin border-default bg-surface-overlay p-1 shadow-raised">
							<Dropdown.Menu
								aria-label={t("MyEvents.sortMenuAria")}
								className="flex flex-col gap-0.5"
								onAction={(key) => {
									setSortBy(key as SortOption);
									setCurrentPage(1);
								}}
							>
								<Dropdown.Item
									id="newest"
									className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
                            focus:bg-surface-hovered transition-colors"
								>
									{t("MyEvents.sortNewest")}
								</Dropdown.Item>
								<Dropdown.Item
									id="date"
									className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
                            focus:bg-surface-hovered transition-colors"
								>
									{t("MyEvents.sortDate")}
								</Dropdown.Item>
							</Dropdown.Menu>
						</Dropdown.Popover>
					</Dropdown>
				</div>
			</div>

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
			{/* Tabs */}
			<Tabs
				items={statusTabs}
				selectedKey={activeTab}
				onSelectionChange={(key) => {
					setActiveTab(String(key));
					setCurrentPage(1);
				}}
				variant="default"
				fitContent
				className="mb-8"
			/>

			{/* ResultsState - Table )*/}
			<div>
				<ResultsState
					loading={resultsStatus === "loading"}
					error={
						resultsStatus === "error"
							? { message: t("MyEvents.errorLoadFailed") }
							: null
					}
					isEmpty={
						resultsStatus === "empty" ||
						(resultsStatus === "results" && filteredEvents.length === 0)
					}
					emptyMessage={t("MyEvents.emptyMessage")}
					layout="list"
					skeletonCount={4}
					skeletonClassName="h-17 min-w-full bg-surface-raised"
				>
					<Table className="">
						<Table.ScrollContainer>
							<Table.Content aria-label={t("MyEvents.tableAria")}>
								<Table.Header className="bg-surface-raised">
									<Table.Column isRowHeader>
										{t("MyEvents.tableEvent")}
									</Table.Column>
									<Table.Column>{t("MyEvents.tableStatus")}</Table.Column>
									<Table.Column>{t("MyEvents.tableDate")}</Table.Column>
									<Table.Column>{t("MyEvents.tableTickets")}</Table.Column>
									<Table.Column>{t("MyEvents.tableActions")}</Table.Column>
								</Table.Header>
								<Table.Body>
									{paginatedEvents.map((eventInfo) => {
										const startDate = formatDate(
											eventInfo.start_date,
											language,
										);
										const endDate = formatDate(eventInfo.end_date, language);
										return (
											<Table.Row key={eventInfo.id}>
												<Table.Cell className="font-medium">
													<div className="flex items-center gap-3">
														{eventInfo.cover_image && (
															<img
																src={eventInfo.cover_image}
																alt={t("MyEvents.coverAlt")}
																className="size-10 rounded-lg object-cover"
															/>
														)}
														<div className="flex flex-col min-w-0">
															<span className="font-semibold text-default truncate">
																{eventInfo.title}
															</span>
															{eventInfo.categories
																?.categorie_name && (
																<span className="text-xs text-secondary truncate">
																	{
																		eventInfo.categories
																			.categorie_name
																	}
																</span>
															)}
															{eventInfo.event_status ===
																"rejected" &&
																eventInfo.rejection_reason && (
																	<span
																		className="text-xs text-danger truncate"
																		title={
																			eventInfo.rejection_reason
																		}
																	>
																		{t("MyEvents.tableReason")}{" "}
																		{eventInfo.rejection_reason}
																	</span>
																)}
														</div>
													</div>
												</Table.Cell>

												<Table.Cell>
													<Chip
														color={statusMap[eventInfo.event_status]}
														variant="secondary"
													>
														{getStatusLabel(eventInfo.event_status)}
													</Chip>
												</Table.Cell>

												<Table.Cell className="text-secondary whitespace-nowrap">
													<span className="font-medium text-default text-xs">
														{startDate.day} {startDate.month}{" "}
														{startDate.year}
													</span>
													{" — "}
													<span className="font-medium text-default text-xs">
														{endDate.day} {endDate.month} {endDate.year}
													</span>
												</Table.Cell>

												<Table.Cell className="text-secondary whitespace-nowrap">
													{formatTickets(
														eventInfo.remaining_tickets,
														eventInfo.event_capacity,
													)}
												</Table.Cell>

												<Table.Cell>
													{renderActionButtons(eventInfo)}
												</Table.Cell>
											</Table.Row>
										);
									})}
								</Table.Body>
							</Table.Content>
						</Table.ScrollContainer>
					</Table>
				</ResultsState>
			</div>

			{/* pagination */}
			<Pagination
				page={currentPage}
				totalPages={totalPages}
				onPageChange={setCurrentPage}
				size="md"
				radius="md"
				variant="primary"
				className="mt-10 mx-auto"
			/>
			<Modal
				isOpen={eventToDelete !== null}
				onOpenChange={(isOpen) => {
					if (!isOpen) {
						setEventToDelete(null);
					}
				}}
			>
				<Modal.Backdrop variant="opaque">
					<Modal.Container size="sm" placement="center">
						<Modal.Dialog
							role="alertdialog"
							aria-labelledby="delete-dialog-title"
							aria-describedby="delete-dialog-description"
							className="rounded-xl border-thin
					border-default bg-surface-overlay p-6 shadow-raised"
						>
							<Modal.Header>
								<h3
									id="delete-dialog-title"
									className="font-display text-lg font-bold
							text-default"
								>
									{t("MyEvents.modalDeleteTitle")}
								</h3>
							</Modal.Header>

							<Modal.Body className="py-4">
								<p
									id="delete-dialog-description"
									className="text-sm text-secondary
							leading-relaxed"
								>
									{t("MyEvents.modalDeleteMessage", {
										title: eventToDelete?.title,
									})}
								</p>
							</Modal.Body>

							<Modal.Footer
								className="flex justify-end gap-3
						pt-4"
							>
								<Button
									variant="secondary"
									size="sm"
									isDisabled={isDeleting}
									onClick={() => setEventToDelete(null)}
								>
									{t("MyEvents.modalCancel")}
								</Button>
								<Button
									variant="danger"
									size="sm"
									isPending={isDeleting}
									isDisabled={isDeleting}
									onClick={() => eventToDelete && handleDelete(eventToDelete.id)}
								>
									{isDeleting
										? t("MyEvents.modalDeleting")
										: t("MyEvents.modalDelete")}
								</Button>
							</Modal.Footer>
						</Modal.Dialog>
					</Modal.Container>
				</Modal.Backdrop>
			</Modal>
		</>
	);
};

export default MyEvents;
