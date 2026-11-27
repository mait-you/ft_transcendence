import { Card, Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCalendarDays, LuCircleAlert, LuCircleCheck, LuClock } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui";
import type { ResultTypes } from "@/components/layout/dashboard/events/DataTable";
import { ROUTES } from "@/constants";
import type { OrganizerEvent } from "@/types";

export interface DashboardStatsProps {
	events: OrganizerEvent[];
	resultsStatus: ResultTypes;
}

export const DashboardStats = ({ events, resultsStatus }: DashboardStatsProps) => {
	const { t } = useTranslation();
	const navigate = useNavigate();

	const totalEvents = events.length;
	const publishedCount = events.filter((event) => event.event_status === "published").length;
	const pendingCount = events.filter((event) => event.event_status === "pending").length;
	const rejectedCount = events.filter((event) => event.event_status === "rejected").length;

	const kpiCards = [
		{
			id: "total",
			label: t("DashboardStats.statTotal"),
			value: totalEvents,
			description: t("DashboardStats.statTotalDesc"),
			icon: <LuCalendarDays className="size-5 text-icon-primary" aria-hidden="true" />,
			iconBgClass: "bg-primary-secondary",
			to: ROUTES.DASHBOARD_MY_EVENTS,
		},
		{
			id: "published",
			label: t("DashboardStats.statPublished"),
			value: publishedCount,
			description: t("DashboardStats.statPublishedDesc"),
			icon: <LuCircleCheck className="size-5 text-icon-success" aria-hidden="true" />,
			iconBgClass: "bg-success-secondary",
			to: `${ROUTES.DASHBOARD_MY_EVENTS}?status=published`,
		},
		{
			id: "pending",
			label: t("DashboardStats.statPending"),
			value: pendingCount,
			description: t("DashboardStats.statPendingDesc"),
			icon: <LuClock className="size-5 text-icon-warning" aria-hidden="true" />,
			iconBgClass: "bg-warning-secondary",
			to: `${ROUTES.DASHBOARD_MY_EVENTS}?status=pending`,
		},
		{
			id: "rejected",
			label: t("DashboardStats.statRejected"),
			value: rejectedCount,
			description: t("DashboardStats.statRejectedDesc"),
			icon: <LuCircleAlert className="size-5 text-icon-danger" aria-hidden="true" />,
			iconBgClass: "bg-danger-secondary",
			to: `${ROUTES.DASHBOARD_MY_EVENTS}?status=rejected`,
		},
	];

	return (
		<section
			aria-label={t("DashboardStats.statsAria")}
			className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
		>
			{kpiCards.map((card) => (
				<Button
					key={card.id}
					variant="ghost"
					onClick={() => navigate(card.to)}
					className="h-auto w-full rounded-xl p-0 text-start"
				>
					<Card className="h-full w-full rounded-xl border-thin border-default bg-surface-raised p-5 shadow-sm transition-colors hover:bg-surface-raised-hovered">
						<Card.Header className="flex items-center justify-between gap-3 p-0">
							<Card.Title className="text-sm font-medium text-secondary">
								{card.label}
							</Card.Title>
							<span
								className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${card.iconBgClass}`}
							>
								{card.icon}
							</span>
						</Card.Header>
						<Card.Content className="p-0 mt-3">
							{resultsStatus === "loading" ? (
								<Skeleton className="h-9 w-16 rounded-md bg-surface-sunken" />
							) : (
								<p className="font-display text-3xl font-bold tracking-tight text-default">
									{card.value}
								</p>
							)}
							<p className="mt-1 text-xs text-tertiary">{card.description}</p>
						</Card.Content>
					</Card>
				</Button>
			))}
		</section>
	);
};

export default DashboardStats;
