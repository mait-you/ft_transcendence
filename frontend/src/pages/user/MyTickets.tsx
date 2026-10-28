import { Badge, Alert } from "@/components/ui";
import { useTranslation } from "react-i18next";

export const MyTickets = () => {
	const { t } = useTranslation();

	// TODO: Fetch user's booked tickets from backend API
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Badge>{t("tickets.badge")}</Badge>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					{t("tickets.title")}
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					{t("tickets.description")}
				</p>

				<div className="max-w-md px-4">
					<Alert variant="neutral" title={t("tickets.empty.title")}>
						{t("tickets.empty.description")}
					</Alert>
				</div>
			</div>
		</div>
	);
};

export default MyTickets;
