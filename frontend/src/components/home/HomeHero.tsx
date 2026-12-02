import { Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { EventCard } from "@/components/events/EventCard";
import { Chip } from "@/components/ui";
import type { Event } from "@/types";

const RandomEventCard = ({ event, loading }: HomeHeroProps) => {
	if (loading) {
		return <Skeleton className="min-h-72 w-full rounded-lg lg:min-h-88" />;
	}

	if (!event) {
		return null;
	}

	return (
		<EventCard.Container
			event={event}
			clickable
			className="min-h-72 gap-2 rounded-lg border-thin border-secondary text-start lg:min-h-88"
		>
			<EventCard.Header showCategory={false} />
			<EventCard.Content compact className="mt-auto" />
			<EventCard.Footer variant="location" />
		</EventCard.Container>
	);
};

interface HomeHeroProps {
	event: Event | null;
	loading: boolean;
}

export const HomeHero = ({ event, loading }: HomeHeroProps) => {
	const { t } = useTranslation();

	return (
		<section className="relative isolate bg-surface-raised/20 rounded-2xl border-thin border-secondary shadow-raised backdrop-blur-xs">
			<div className="absolute -start-24 -top-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl" />
			<div className="absolute -bottom-32 end-1/3 -z-10 size-72 rounded-full bg-highlight/10 blur-3xl" />

			<div className="grid grid-cols-1 items-center gap-6 p-4 lg:grid-cols-2">
				<div className="flex flex-col justify-center gap-5 py-4 text-start lg:py-10">
					<Chip radius="full" className="w-fit">
						{t("Navbar.brandName")}
					</Chip>

					<h1 className="font-display text-4xl font-bold text-default md:text-5xl lg:text-6xl">
						{t("Footer.discoverEvents")}
					</h1>

					<p className="max-w-md text-md text-secondary lg:text-lg">
						{t("Footer.tagline")}
					</p>
				</div>
				<RandomEventCard event={event} loading={loading} />
			</div>
		</section>
	);
};

export default HomeHero;
