import { useTranslation } from "react-i18next";

import { Chip } from "@/components/ui";

export const Privacy = () => {
	const { t } = useTranslation();

	return (
		<section className="mx-auto w-full max-w-content px-4 py-12 md:py-16 text-start">
			<header className="mb-8 flex flex-col items-start gap-3">
				<Chip>{t("Privacy.badge")}</Chip>
				<h1 className="font-display text-3xl font-bold tracking-tight text-default md:text-4xl">
					{t("Privacy.title")}
				</h1>
				<p className="text-xs font-medium text-tertiary">{t("Privacy.lastUpdated")}</p>
				<p className="text-md leading-relaxed text-secondary">{t("Privacy.intro")}</p>
			</header>

			<div className="space-y-4">
				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Privacy.section1Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Privacy.section1Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Privacy.section2Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Privacy.section2Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Privacy.section3Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Privacy.section3Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Privacy.section4Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Privacy.section4Body")}
					</p>
				</article>

				<article className="rounded-xl border-thin border-default bg-surface-raised p-6 shadow-raised">
					<h2 className="font-display text-lg font-semibold text-default">
						{t("Privacy.section5Title")}
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-secondary">
						{t("Privacy.section5Body")}
					</p>
				</article>
			</div>
		</section>
	);
};

export default Privacy;
