import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import homeHeroTitleArDark from "@/assets/home-hero-title-ar-dark.svg";
import homeHeroTitleAr from "@/assets/home-hero-title-ar.svg";
import homeHeroTitleEnDark from "@/assets/home-hero-title-en-dark.svg";
import homeHeroTitleEn from "@/assets/home-hero-title-en.svg";
import homeHeroTitleFrDark from "@/assets/home-hero-title-fr-dark.svg";
import homeHeroTitleFr from "@/assets/home-hero-title-fr.svg";

import { EventCard } from "@/components/events/EventCard";
import { Chip, ResultsState } from "@/components/ui";
import { useLanguage, useTheme } from "@/hooks";
import type { Event } from "@/types";

const HERO_TITLE_SVGS = {
	en: { light: homeHeroTitleEn, dark: homeHeroTitleEnDark },
	fr: { light: homeHeroTitleFr, dark: homeHeroTitleFrDark },
	ar: { light: homeHeroTitleAr, dark: homeHeroTitleArDark },
};

interface RandomEventCardProps {
	event: Event;
}

const RandomEventCard = ({ event }: RandomEventCardProps) => {
	return (
		<EventCard.Container
			event={event}
			clickable
			size="lg"
			className="h-full min-h-72 gap-2 rounded-lg border-thin border-secondary text-start lg:min-h-104"
		>
			<EventCard.Header showCategory={false} />
			<EventCard.Content compact className="mt-auto" />
			<EventCard.Footer variant="location" className="mb-3 lg:mb-4" />
		</EventCard.Container>
	);
};

export interface HomeHeroProps {
	event: Event | null;
	loading: boolean;
	error: string | null;
	onRetry: () => void;
	search: ReactNode;
}

export const HomeHero = ({ event, loading, error, onRetry, search }: HomeHeroProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const { resolvedTheme } = useTheme();

	const titleSrc = HERO_TITLE_SVGS[language][resolvedTheme];
	const titleAlt = t("HomeHero.title");

	return (
		<section className="relative isolate rounded-lg border-thin border-default bg-surface-raised/20 shadow-raised backdrop-blur-xs">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-lg"
			>
				<div className="absolute -inset-s-24 -top-24 size-80 rounded-full bg-primary/18 blur-3xl" />
				<div className="absolute inset-e-1/3 -bottom-32 size-72 rounded-full bg-highlight/10 blur-3xl" />
			</div>

			<div className="grid grid-cols-1 items-center gap-6 p-4 sm:p-6 lg:min-h-120 lg:grid-cols-2">
				<div className="flex flex-col justify-center gap-4 py-4 text-start sm:gap-6 lg:py-8">
					<Chip radius="full" className="w-fit">
						{t("Navbar.brandName")}
					</Chip>

					<h1>
						<img src={titleSrc} alt={titleAlt} className="w-full h-auto" />
					</h1>

					<p className="max-w-md text-md text-secondary lg:text-lg">
						{t("Footer.tagline")}
					</p>

					{search}
				</div>
				<ResultsState
					loading={loading}
					error={error ? { message: error } : null}
					isEmpty={!event}
					emptyMessage={t("Home.eventsEmpty")}
					skeletonClassName="h-72 w-full max-w-none lg:h-104"
					onRetry={onRetry}
				>
					{event && <RandomEventCard event={event} />}
				</ResultsState>
			</div>
		</section>
	);
};

export default HomeHero;
