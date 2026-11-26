import { Chip, ResultsState } from "@/components/ui";
import { Table } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { formatDate } from "@/utils/formatDate";
import { useLanguage } from "@/hooks/language/useLanguage";
import type { OrganizerEvent, EventStatus } from "@/types";
import { EventActionButtons } from "./EventActionButtons";

export type ResultTypes = "results" | "loading" | "error" | "empty";
type colorType = "default" | "primary" | "success" | "warning" | "danger";

const statusMap: Record<EventStatus, colorType> = {
	published: "success",
	approved: "primary",
	pending: "warning",
	rejected: "danger",
	suspended: "danger",
	completed: "default",
	draft: "default",
};

interface MyEventsTableProps {
	events: OrganizerEvent[];
	resultsStatus: ResultTypes;
	totalFilteredCount: number;
	skeletonCount?: number;
	loading: string | null;
	isDeleting: boolean;
	onSubmit: (id: string) => void;
	onPublish: (id: string) => void;
	onUnpublish: (id: string) => void;
	onDelete: (event: OrganizerEvent) => void;
}

export const MyEventsTable = ({
	events,
	resultsStatus,
	totalFilteredCount,
	skeletonCount = 4,
	loading,
	isDeleting,
	onSubmit,
	onPublish,
	onUnpublish,
	onDelete,
}: MyEventsTableProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();

	const getStatusLabel = (status: EventStatus) => {
		switch (status) {
			case "draft":
				return t("MyEventsTable.statusDraft");
			case "pending":
				return t("MyEventsTable.statusPending");
			case "approved":
				return t("MyEventsTable.statusApproved");
			case "published":
				return t("MyEventsTable.statusPublished");
			case "rejected":
				return t("MyEventsTable.statusRejected");
			case "suspended":
				return t("MyEventsTable.statusSuspended");
			case "completed":
				return t("MyEventsTable.statusCompleted");
		}
	};

	const formatTickets = (remaining: number | null, capacity: number | null) => {
		if (capacity === null || capacity === undefined) {
			return t("MyEventsTable.tableUnlimited");
		}
		return `${remaining ?? 0} / ${capacity}`;
	};

	return (
		<ResultsState
			loading={resultsStatus === "loading"}
			error={
				resultsStatus === "error" ? { message: t("MyEventsTable.errorLoadFailed") } : null
			}
			isEmpty={
				resultsStatus === "empty" ||
				(resultsStatus === "results" && totalFilteredCount === 0)
			}
			emptyMessage={t("MyEventsTable.emptyMessage")}
			layout="list"
			skeletonCount={skeletonCount}
			skeletonClassName="h-16 min-w-full bg-surface-raised"
		>
			<Table className="">
				<Table.ScrollContainer>
					<Table.Content aria-label={t("MyEventsTable.tableAria")}>
						<Table.Header className="bg-surface-raised">
							<Table.Column isRowHeader>{t("MyEventsTable.tableEvent")}</Table.Column>
							<Table.Column>{t("MyEventsTable.tableStatus")}</Table.Column>
							<Table.Column>{t("MyEventsTable.tableDate")}</Table.Column>
							<Table.Column>{t("MyEventsTable.tableTickets")}</Table.Column>
							<Table.Column>{t("MyEventsTable.tableActions")}</Table.Column>
						</Table.Header>
						<Table.Body>
							{events.map((eventInfo) => {
								const startDate = formatDate(eventInfo.start_date, language);
								const endDate = formatDate(eventInfo.end_date, language);
								return (
									<Table.Row key={eventInfo.id}>
										<Table.Cell className="font-medium">
											<div className="flex items-center gap-3">
												{eventInfo.cover_image && (
													<img
														src={eventInfo.cover_image}
														alt={t("MyEventsTable.coverAlt")}
														className="size-10 rounded-lg object-cover"
													/>
												)}
												<div className="flex flex-col min-w-0">
													<span className="font-semibold text-default truncate">
														{eventInfo.title}
													</span>
													{eventInfo.categories?.categorie_name && (
														<span className="text-xs text-secondary truncate">
															{eventInfo.categories.categorie_name}
														</span>
													)}
													{eventInfo.event_status === "rejected" &&
														eventInfo.rejection_reason && (
															<span className="text-xs text-danger">
																{t("MyEventsTable.tableReason")}{" "}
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

										<Table.Cell className="text-secondary whitespace-nowrap flex md:table-cell md:gap-2 flex-col md:flex-row items-center">
											<span className="font-medium text-default text-xs">
												{startDate.day} {startDate.month} {startDate.year}
											</span>
											<span className="md:mx-1.5">—</span>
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
											<EventActionButtons
												event={eventInfo}
												loading={loading}
												isDeleting={isDeleting}
												onSubmit={onSubmit}
												onPublish={onPublish}
												onUnpublish={onUnpublish}
												onDelete={onDelete}
											/>
										</Table.Cell>
									</Table.Row>
								);
							})}
						</Table.Body>
					</Table.Content>
				</Table.ScrollContainer>
			</Table>
		</ResultsState>
	);
};
