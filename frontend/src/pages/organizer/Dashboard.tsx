import { useTranslation } from "react-i18next";
import { LuPlus } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import { Alert, Button, ResultsState } from "@/components/ui";
import { DashboardStats } from "@/components/layout/dashboard/DashboardStats";
import { NeedsAttentionSection } from "@/components/layout/dashboard/NeedsAttentionSection";
import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import { PublishedEventsSection } from "@/components/layout/dashboard/PublishedEventsSection";
import { ROUTES } from "@/constants";
import { useOrganizerEvents } from "@/hooks/events/useOrganizerEvents";

export const Dashboard = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const {
		events,
		resultsStatus,
		loading,
		error,
		refetch,
		actionError,
		clearActionError,
		handleSubmit,
		handlePublish,
	} = useOrganizerEvents();

	return (
		<div className="flex flex-col gap-4 sm:gap-6">
			<PageHeader
				title={t("Dashboard.title")}
				subtitle={t("Dashboard.subtitle")}
				className="mb-0! gap-4!"
			>
				<Button
					variant="secondary"
					size="md"
					onClick={() => navigate(ROUTES.DASHBOARD_MY_EVENTS)}
				>
					{t("Dashboard.viewMyEvents")}
				</Button>
				<Button
					variant="primary"
					size="md"
					onClick={() => navigate(ROUTES.DASHBOARD_CREATE_EVENT)}
				>
					<LuPlus className="size-4" aria-hidden="true" />
					{t("PageHeader.createButton")}
				</Button>
			</PageHeader>

			{actionError && (
				<Alert
					variant="danger"
					title={t("Dashboard.errorActionFailed")}
					onClose={clearActionError}
				>
					{actionError}
				</Alert>
			)}

			<ResultsState
				loading={false}
				error={error ? { message: error } : null}
				isEmpty={false}
				onRetry={refetch}
			>
				<DashboardStats events={events} resultsStatus={resultsStatus} />

				<div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-12">
					<div className="xl:col-span-7">
						<NeedsAttentionSection
							events={events}
							resultsStatus={resultsStatus}
							loadingId={loading}
							onSubmit={handleSubmit}
							onPublish={handlePublish}
						/>
					</div>

					<div className="xl:col-span-5">
						<PublishedEventsSection events={events} resultsStatus={resultsStatus} />
					</div>
				</div>
			</ResultsState>
		</div>
	);
};

export default Dashboard;
