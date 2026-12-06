import { useTranslation } from "react-i18next";
import { LuCompass, LuQrCode, LuTicket } from "react-icons/lu";

export const HomeHowItWorks = () => {
	const { t } = useTranslation();

	const steps = [
		{
			number: "01",
			icon: LuCompass,
			badgeClass: "bg-primary-secondary text-primary ring-1 ring-primary/30",
			title: t("HomeHowItWorks.step1Title"),
			description: t("HomeHowItWorks.step1Description"),
		},
		{
			number: "02",
			icon: LuTicket,
			badgeClass: "bg-success-secondary text-success ring-1 ring-success/30",
			title: t("HomeHowItWorks.step2Title"),
			description: t("HomeHowItWorks.step2Description"),
		},
		{
			number: "03",
			icon: LuQrCode,
			badgeClass: "bg-warning-secondary text-warning ring-1 ring-warning/30",
			title: t("HomeHowItWorks.step3Title"),
			description: t("HomeHowItWorks.step3Description"),
		},
	];

	return (
		<section id="how-it-works" className="flex scroll-mt-24 flex-col gap-8 py-2 text-start">
			<div className="flex flex-col gap-1.5">
				<p className="text-xs font-semibold uppercase tracking-widest text-primary">
					{t("HomeHowItWorks.label")}
				</p>
				<h2 className="font-display text-2xl font-bold text-default md:text-3xl">
					{t("HomeHowItWorks.title")}
				</h2>
			</div>

			<div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
				<div className="pointer-events-none absolute inset-x-12 top-6 hidden h-px bg-linear-to-r from-primary/40 via-success/40 to-warning/40 md:block" />

				{steps.map(({ number, icon: Icon, badgeClass, title, description }) => (
					<div key={number} className="relative flex flex-col gap-4">
						<div className="flex items-center gap-3">
							<span
								className={`relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold shadow-xs ${badgeClass}`}
							>
								{number}
							</span>
							<span className="h-px flex-1 bg-default/40 md:hidden" />
						</div>

						<div className="flex flex-col gap-1.5">
							<h3 className="flex items-center gap-2 text-lg font-semibold text-default">
								<Icon className="size-4 shrink-0 text-secondary" />
								<span>{title}</span>
							</h3>
							<p className="text-sm leading-relaxed text-secondary">{description}</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default HomeHowItWorks;
