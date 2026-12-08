import { useTranslation } from "react-i18next";
import { LuCalendarDays, LuCircleCheck, LuClock, LuTicket } from "react-icons/lu";

import { Alert, Button } from "@/components/ui";
import { DashboardStatCard } from "@/components/layout/dashboard/DashboardStatCard";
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
	const {
		ticketsSold,
		loading: ticketsLoading,
		error: ticketsError,
		refetch: refetchTickets,
	} = useOrganizerTickets();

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
			value: ticketsSold,
			description: t("DashboardStats.statTicketsSoldDesc"),
			isLoading: ticketsLoading,
			icon: LuTicket,
			iconClass: "bg-primary-secondary text-icon-primary",
			to: ROUTES.DASHBOARD_MY_TICKETS,
		},
	];

	return (
		<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{kpiCards.map(({ id, ...card }) =>
				id === "tickets-sold" && ticketsError && !ticketsLoading ? (
					<Alert key={id} variant="danger" title={card.label}>
						<span className="block">{t("DashboardStats.statTicketsSoldError")}</span>
						<Button
							size="sm"
							variant="primary"
							onPress={() => void refetchTickets()}
							className="mt-3"
						>
							{t("ResultsState.tryAgain")}
						</Button>
					</Alert>
				) : (
					<DashboardStatCard key={id} {...card} />
				),
			)}
		</section>
	);
};

export default DashboardStats;
