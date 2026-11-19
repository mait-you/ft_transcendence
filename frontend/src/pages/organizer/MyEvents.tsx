import { Button, SearchField, Tabs, Pagination, Chip, ResultsState } from "@/components/ui";
import { LuPlus, LuChevronDown } from "react-icons/lu";
import { Dropdown, Table } from "@heroui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants";
import { fetchOrganizerEvents } from "@/services/eventService";
import type { OrganizerEvent, EventStatus } from "@/types";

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

const formatDate = (dateStr: string) => {
	if (!dateStr) return "—";
	const date = new Date(dateStr);
	if (isNaN(date.getTime())) return dateStr;
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(date);
};

const formatTickets = (remaining: number | null, capacity: number | null) => {
	if (capacity === null || capacity === undefined) return "Unlimited";
	return `${remaining ?? 0} / ${capacity}`;
};

export const MyEvents = () => {
	const limit = 4;
	const [searchQuery, setSearchQuery] = useState("");
	const [events, setEvents] = useState<OrganizerEvent[]>([]);
	const [activeTab, setActiveTab] = useState("all");
	const [currentPage, setCurrentPage] = useState(1);
	const [resultsStatus, setResultsStatus] = useState<ResultTypes>("empty");
	const [sortBy, setSortBy] = useState<SortOption>("newest");
	const navigate = useNavigate();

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
							Edit
						</Button>
						<Button variant="primary" size="sm">
							Submit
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
							View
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
							Edit
						</Button>
						<Button variant="primary" size="sm">
							Publish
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
							View
						</Button>
						<Button variant="tertiary" size="sm">
							Unpublish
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
							Edit
						</Button>
						<Button variant="primary" size="sm">
							Submit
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
							View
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
	return (
		<>
			{/* 1- header */}
			<div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-10">
				<div>
					<span className="text-xs font-medium text-primary uppercase tracking-wider">
						Organizer workspace
					</span>
					<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
						My Events
					</h1>
					<p className="text-tertiary">
						Create, review, and manage every stage of your events.
					</p>
				</div>
				<Button
					variant="primary"
					size="md"
					onClick={() => navigate(ROUTES.DASHBOARD_CREATE_EVENT)}
				>
					<LuPlus className="size-4" />
					Create Event
				</Button>
			</div>

			<div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-6 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-sm">
				{/* Search Input */}
				<SearchField
					aria-label="Search events"
					placeholder="Search events by title"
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
						Sort by:
					</span>
					<Dropdown>
						<Button
							aria-label="Sort"
							variant="secondary"
							size="lg"
							className="inline-flex items-center justify-between gap-2 text-sm font-medium"
						>
							<span>
								{sortBy === "newest" ? "Recently Created" : "Upcoming Events"}
							</span>
							<LuChevronDown className="size-4 text-tertiary" />
						</Button>

						<Dropdown.Popover className="min-w-44 rounded-xl border-thin border-default bg-surface-overlay p-1 shadow-raised">
							<Dropdown.Menu
								aria-label="Sort options"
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
									Recently Created
								</Dropdown.Item>
								<Dropdown.Item
									id="date"
									className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
                            focus:bg-surface-hovered transition-colors"
								>
									Upcoming Events
								</Dropdown.Item>
							</Dropdown.Menu>
						</Dropdown.Popover>
					</Dropdown>
				</div>
			</div>

			{/* Tabs */}
			<Tabs
				items={[
					{ id: "all", label: "All" },
					{ id: "draft", label: "Draft" },
					{ id: "pending", label: "Pending" },
					{ id: "approved", label: "Approved" },
					{ id: "published", label: "Published" },
					{ id: "rejected", label: "Rejected" },
					{ id: "suspended", label: "Suspended" },
					{ id: "completed", label: "Completed" },
				]}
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
							? { message: "Failed to load events list." }
							: null
					}
					isEmpty={
						resultsStatus === "empty" ||
						(resultsStatus === "results" && filteredEvents.length === 0)
					}
					emptyMessage="No events match your current filter criteria."
					layout="list"
					skeletonCount={3}
					onRetry={() => setResultsStatus("results")}
				>
					<Table className=" mb-8">
						<Table.ScrollContainer>
							<Table.Content aria-label="My Events table">
								<Table.Header className="bg-surface-raised">
									<Table.Column isRowHeader>Event</Table.Column>
									<Table.Column>Status</Table.Column>
									<Table.Column>Date</Table.Column>
									<Table.Column>Tickets</Table.Column>
									<Table.Column>Actions</Table.Column>
								</Table.Header>
								<Table.Body>
									{paginatedEvents.map((eventInfo) => {
										return (
											<Table.Row key={eventInfo.id}>
												<Table.Cell className="font-medium">
													<div className="flex items-center gap-3">
														{eventInfo.cover_image && (
															<img
																src={eventInfo.cover_image}
																alt="cover image"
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
																	<span className="text-xs text-danger truncate">
																		Reason:{" "}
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
														{eventInfo.event_status}
													</Chip>
												</Table.Cell>

												<Table.Cell className="text-secondary whitespace-nowrap">
													<span className="font-medium text-default text-xs">
														{formatDate(eventInfo.start_date)}
													</span>
													{" - "}
													<span className="font-medium text-default text-xs">
														{formatDate(eventInfo.end_date)}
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
				className="mt-2 mx-auto"
			/>
		</>
	);
};

export default MyEvents;
