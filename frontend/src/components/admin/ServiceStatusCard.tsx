import { Chip } from "@/components/ui";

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
	const isUp = status === "up";
	return (
		<article className="rounded-lg border-thin border-default bg-surface-raised p-5 shadow-raised">
			{/* Service name and status */}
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
					className="text-[10px] font-semibold uppercase"
				>
					{isUp ? "Operational" : "Unavailable"}
				</Chip>
			</div>

			{/* Service metrics */}
			<div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
				<div>
					<p className="text-[9px] text-secondary">30-day uptime</p>

					<p className="-mt-1 font-semibold text-[11px]">
						{uptime30d !== null ? `${uptime30d}%` : "Not available"}
					</p>
				</div>

				<div>
					<p className="text-[9px] text-secondary">Response time</p>

					<p className="-mt-1 font-semibold text-[11px]">
						{responseTimeMs !== null ? `${responseTimeMs} ms` : "Not measured"}
					</p>
				</div>
			</div>

			{/* Progress Uptime history Bar */}
			<div className="mt-4 rounded bg-surface-sunken p-3">
				<p className="text-xs text-secondary">Daily uptime history is not yet available.</p>
			</div>
		</article>
	);
};

export default ServiceStatusCard;
