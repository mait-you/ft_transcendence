import { Card } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuSparkles, LuTicket, LuUsers } from "react-icons/lu";

export const HomeBenefits = () => {
	const { t } = useTranslation();

	const benefits = [
		{
			icon: LuSparkles,
			iconClass: "bg-primary-secondary text-primary ring-1 ring-primary/25",
			cardClass:
				"from-primary/10 via-surface-raised to-surface-raised hover:border-primary/40",
			title: t("HomeBenefits.curatedTitle"),
			description: t("HomeBenefits.curatedDescription"),
		},
		{
			icon: LuTicket,
			iconClass: "bg-success-secondary text-success ring-1 ring-success/25",
			cardClass:
				"from-success/10 via-surface-raised to-surface-raised hover:border-success/40",
			title: t("HomeBenefits.bookingTitle"),
			description: t("HomeBenefits.bookingDescription"),
		},
		{
			icon: LuUsers,
			iconClass: "bg-warning-secondary text-warning ring-1 ring-warning/25",
			cardClass:
				"from-warning/10 via-surface-raised to-surface-raised hover:border-warning/40",
			title: t("HomeBenefits.communityTitle"),
			description: t("HomeBenefits.communityDescription"),
		},
	];

	return (
		<section className="flex flex-col gap-6 text-start">
			<div className="flex flex-col gap-1.5">
				<p className="text-xs font-semibold uppercase tracking-widest text-primary">
					{t("HomeBenefits.label")}
				</p>
				<h2 className="font-display text-2xl font-bold text-default md:text-3xl">
					{t("HomeBenefits.title")}
				</h2>
			</div>

			<div className="grid grid-cols-1 gap-5 md:grid-cols-3">
				{benefits.map(({ icon: Icon, iconClass, cardClass, title, description }) => (
					<Card
						key={title}
						className={`flex-col items-start gap-4 rounded-2xl border border-default/70 bg-gradient-to-br p-6 transition-all duration-200 hover:-translate-y-0.5 ${cardClass}`}
					>
						<span
							className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}
						>
							<Icon className="size-6" />
						</span>
						<Card.Content className="gap-1.5 p-0">
							<Card.Title className="text-lg font-semibold text-default">
								{title}
							</Card.Title>
							<Card.Description className="text-sm leading-relaxed text-secondary">
								{description}
							</Card.Description>
						</Card.Content>
					</Card>
				))}
			</div>
		</section>
	);
};
