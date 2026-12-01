import { Card, Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCalendarDays, LuCircleCheck, LuClock, LuTicket } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui";
import type { ResultTypes } from "@/components/layout/dashboard/events/DataTable";
import { ROUTES } from "@/constants";
import { useOrganizerTickets } from "@/hooks/tickets/useOrganizerTickets";
import type { OrganizerEvent } from "@/types";

export interface DashboardStatsProps {
	events: OrganizerEvent[];
	resultsStatus: ResultTypes;
}

export const DashboardStats = ({ events, resultsStatus }: DashboardStatsProps) => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { ticketsSold, loading: ticketsLoading, error: ticketsError } = useOrganizerTickets();

	const totalEvents = events.length;
	const publishedCount = events.filter((event) => event.event_status === "published").length;
	const pendingCount = events.filter((event) => event.event_status === "pending").length;

	const kpiCards = [
		{
			id: "total",
			label: t("DashboardStats.statTotal"),
			value: totalEvents,
			description: t("DashboardStats.statTotalDesc"),
			isLoading: resultsStatus === "loading",
			isError: false,
			icon: LuCalendarDays,
			iconClass: "bg-primary-secondary text-icon-primary",
			to: ROUTES.DASHBOARD_MY_EVENTS,
		},
		{
			id: "published",
			label: t("DashboardStats.statPublished"),
			value: publishedCount,
			description: t("DashboardStats.statPublishedDesc"),
			isLoading: resultsStatus === "loading",
			isError: false,
			icon: LuCircleCheck,
			iconClass: "bg-success-secondary text-icon-success",
			to: `${ROUTES.DASHBOARD_MY_EVENTS}?status=published`,
		},
		{
			id: "pending",
			label: t("DashboardStats.statPending"),
			value: pendingCount,
			description: t("DashboardStats.statPendingDesc"),
			isLoading: resultsStatus === "loading",
			isError: false,
			icon: LuClock,
			iconClass: "bg-warning-secondary text-icon-warning",
			to: `${ROUTES.DASHBOARD_MY_EVENTS}?status=pending`,
		},
		{
			id: "tickets-sold",
			label: t("DashboardStats.statTicketsSold"),
			value: ticketsError ? "—" : ticketsSold,
			description: ticketsError
				? t("DashboardStats.statTicketsSoldError")
				: t("DashboardStats.statTicketsSoldDesc"),
			isLoading: ticketsLoading,
			isError: ticketsError,
			icon: LuTicket,
			iconClass: "bg-primary-secondary text-icon-primary",
			to: ROUTES.DASHBOARD_MY_TICKETS,
		},
	];

	return (
		<section
			aria-label={t("DashboardStats.statsAria")}
			className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
		>
			{kpiCards.map(
				({
					id,
					label,
					value,
					description,
					isLoading,
					isError,
					icon: Icon,
					iconClass,
					to,
				}) => (
					<Button
						key={id}
						variant="ghost"
						radius="lg"
						fullWidth
						onClick={() => navigate(to)}
						className="h-auto w-auto p-0 text-start"
					>
						<Card className="size-full rounded-lg border-thin border-default bg-surface-raised p-5 shadow-raised transition-colors hover:bg-surface-raised-hovered">
							<Card.Header className="flex-row items-center justify-between gap-3 px-4 py-2">
								<Card.Title className="text-lg font-medium text-secondary">
									{label}
								</Card.Title>
								<span
									className={`flex size-13 shrink-0 items-center justify-center rounded-md ${iconClass}`}
								>
									<Icon className="size-8" aria-hidden="true" />
								</span>
							</Card.Header>

							<Card.Content className="px-4 py-2">
								{isLoading ? (
									<Skeleton className="h-9 w-16 rounded-md bg-surface-sunken" />
								) : (
									<p className="font-display text-3xl font-bold tracking-tight text-default">
										{value}
									</p>
								)}
								<p
									className={`text-xs ${isError ? "text-danger" : "text-tertiary"}`}
								>
									{description}
								</p>
							</Card.Content>
						</Card>
					</Button>
				),
			)}
		</section>
	);
};

export default DashboardStats;
