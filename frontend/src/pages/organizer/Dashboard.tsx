import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui";
import { DashboardStats } from "@/components/layout/dashboard/DashboardStats";
import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import { ROUTES } from "@/constants";
import { useOrganizerEvents } from "@/hooks/events/useOrganizerEvents";

export const Dashboard = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { events, resultsStatus } = useOrganizerEvents();

	return (
		<>
			<PageHeader
				title={t("Dashboard.title")}
				subtitle={t("Dashboard.subtitle")}
				secondaryAction={
					<Button
						variant="secondary"
						size="md"
						onClick={() => navigate(ROUTES.DASHBOARD_MY_EVENTS)}
					>
						{t("Dashboard.viewMyEvents")}
					</Button>
				}
			/>

			<DashboardStats events={events} resultsStatus={resultsStatus} />
		</>
	);
};

export default Dashboard;
