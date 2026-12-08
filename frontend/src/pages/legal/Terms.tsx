import { useTranslation } from "react-i18next";

import { Chip } from "@/components/ui";

export const Terms = () => {
	const { t } = useTranslation();

	return (
		<section className="mx-auto w-full max-w-content px-4 py-12 md:py-16 text-start">
			<header className="mb-8 flex flex-col items-start gap-3">
				<Chip>{t("Terms.badge")}</Chip>
				<h1 className="font-display text-3xl font-bold tracking-tight text-default md:text-4xl">
					{t("Terms.title")}
				</h1>
				<p className="text-xs font-medium text-tertiary">{t("Terms.lastUpdated")}</p>
				<p className="text-md leading-relaxed text-secondary">{t("Terms.intro")}</p>
			</header>

			<div className="space-y-4">
				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Terms.section1Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Terms.section1Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Terms.section2Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Terms.section2Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Terms.section3Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Terms.section3Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Terms.section4Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Terms.section4Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Terms.section5Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Terms.section5Body")}
					</p>
				</article>
			</div>
		</section>
	);
};

export default Terms;
