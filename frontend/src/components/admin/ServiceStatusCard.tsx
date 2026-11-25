import { Chip } from "@/components/ui";
import { useTranslation } from "react-i18next";

type ServiceStatusCardProps = {
	name: string;
	status: "up" | "down";
	responseTimeMs: number | null;
	uptime30d: number | null;
};

export const ServiceStatusCard = ({
	name,
	status,
	responseTimeMs,
	uptime30d,
}: ServiceStatusCardProps) => {
	const { t } = useTranslation();
	const isUp = status === "up";
	// TODO: Use ServiceStatusCard.key instead of SystemStatus.card.key
	return (
		<article className="rounded-lg border-thin border-default bg-surface-raised p-5 shadow-raised">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="flex items-center gap-2.5">
					<span
						aria-hidden="true"
						className={`size-3 shrink-0 rounded-full ${
							isUp ? "bg-success" : "bg-danger"
						}`}
					/>

					<h3 className="font-semibold text-default">{name}</h3>
				</div>

				<Chip
					color={isUp ? "success" : "danger"}
					variant="soft"
					size="sm"
					className="text-xs font-semibold uppercase"
				>
					{isUp ? t("SystemStatus.card.operational") : t("SystemStatus.card.unavailable")}
				</Chip>
			</div>

			<div className="text-sm mt-6 flex flex-wrap gap-x-8 gap-y-4">
				<div>
					<p className="text-secondary">{t("SystemStatus.card.uptime")}</p>

					<p className="mt-1 font-semibold">
						{uptime30d !== null ? `${uptime30d}%` : t("SystemStatus.notAvailable")}
					</p>
				</div>

				<div>
					<p className="text-secondary">{t("SystemStatus.card.responseTime")}</p>

					<p className="mt-1 font-semibold">
						{responseTimeMs !== null
							? `${responseTimeMs} ms`
							: t("SystemStatus.card.notMeasured")}
					</p>
				</div>
			</div>

			<div className="mt-4 rounded-md bg-surface-sunken p-3">
				<p className="text-xs text-secondary">
					{t("SystemStatus.card.historyUnavailable")}
				</p>
			</div>
		</article>
	);
};

export default ServiceStatusCard;
