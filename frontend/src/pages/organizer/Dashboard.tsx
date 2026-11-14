import { useTranslation } from "react-i18next";

import { Chip } from "@/components/ui";

export const Dashboard = () => {
	const { t } = useTranslation();

	// TODO: Fetch organizer dashboard events from backend API
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Chip>{t("Dashboard.badge")}</Chip>

				<h1 className="font-display text-3xl font-bold tracking-tight text-default md:text-5xl lg:text-6xl">
					{t("Dashboard.title")}
				</h1>

				<p className="max-w-md text-sm text-secondary md:text-md lg:text-lg">
					{t("Dashboard.description")}
				</p>
			</div>
		</div>
	);
};

export default Dashboard;
