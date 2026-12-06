import { Card, Skeleton } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Alert, Button, Chip } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks/auth/useAuth";
import { fetchSystemStatus } from "@/services/systemStatusService";

const serviceIds = ["frontend", "backend", "postgresql"] as const;
const statusDisplay = {
	up: { color: "success", label: "SystemStatus.card.operational" },
	down: { color: "danger", label: "SystemStatus.card.unavailable" },
	unknown: { color: "default", label: "SystemStatus.statusUnavailable" },
} as const;

export const DashboardSystemStatus = () => {
	const { t } = useTranslation();
	const { user } = useAuth();
	const { data, isFetching, isError, refetch } = useQuery({
		queryKey: ["admin-dashboard-status", user?.id],
		queryFn: fetchSystemStatus,
		gcTime: 0,
		retry: false,
	});

	const services = serviceIds.map((id) => {
		const status = isError ? undefined : data?.dependencies[id]?.status;
		const display = statusDisplay[status ?? "unknown"] ?? statusDisplay.unknown;
		return { id, status, ...display };
	});
	let summary = "AdminDashboard.servicesUnknown";
	if (services.every((service) => service.status === "up")) {
		summary = "AdminDashboard.servicesHealthy";
	} else if (services.some((service) => service.status === "down")) {
		summary = "AdminDashboard.servicesDown";
	}

	return (
		<Card className="min-w-0 rounded-xl border-thin border-default bg-surface-raised p-5 shadow-raised">
			<Card.Header className="flex-row flex-wrap items-center justify-between gap-3 p-0">
				<h2 className="font-display text-lg font-bold text-default">
					{t("SystemStatus.title")}
				</h2>
				<Button
					variant="ghost-soft"
					size="sm"
					isPending={isFetching}
					onPress={() => void refetch()}
				>
					{t(isFetching ? "SystemStatus.refreshing" : "SystemStatus.refresh")}
				</Button>
			</Card.Header>
			<Card.Content className="space-y-4 p-0 pt-4" aria-busy={isFetching}>
				<p role="status" className="text-sm text-secondary">
					{t(isFetching ? "SystemStatus.checking" : summary)}
				</p>
				{isError && (
					<div role="alert">
						<Alert variant="danger" title={t("AdminDashboard.healthError")}>
							{t("AdminDashboard.healthRetry")}
						</Alert>
					</div>
				)}
				<ul className="divide-y divide-default">
					{services.map(({ id, color, label }) => (
						<li
							key={id}
							className="flex flex-wrap items-center justify-between gap-2 py-3"
						>
							<span className="text-sm font-medium">
								{t(`SystemStatus.services.${id}`)}
							</span>
							{isFetching ? (
								<Skeleton className="h-6 w-20 rounded-md bg-surface-sunken" />
							) : (
								<Chip size="sm" variant="soft" color={color}>
									{t(label)}
								</Chip>
							)}
						</li>
					))}
				</ul>
				<Link
					to={ROUTES.SYSTEM_STATUS}
					className="inline-block rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-border-focused)"
				>
					{t("AdminDashboard.viewSystemStatus")}
				</Link>
			</Card.Content>
		</Card>
	);
};
