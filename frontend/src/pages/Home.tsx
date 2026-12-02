import { useState } from "react";

import { HomeBenefits } from "@/components/home/HomeBenefits";
import { HomeCategories } from "@/components/home/HomeCategories";
import { HomeEventTabs } from "@/components/home/HomeEventTabs";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeOrganizerBanner } from "@/components/home/HomeOrganizerBanner";
import { useEventPage } from "@/hooks";
import type { EventFilters } from "@/types";

const UPCOMING_EVENTS_FILTERS: EventFilters = { upcoming: true };

export const Home = () => {
	const { events, loading, error } = useEventPage(UPCOMING_EVENTS_FILTERS, 1, 10);
	const [randomValue] = useState(() => Math.random());
	const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>();

	const RandomEvent =
		!error && events.length > 0 ? events[Math.floor(randomValue * events.length)] : null;

	return (
		<div className="max-w-page mx-auto flex flex-col w-full gap-12 px-4 py-12">
			<HomeHero event={RandomEvent} loading={loading} />
			<HomeCategories selectedId={selectedCategoryId} onSelect={setSelectedCategoryId} />
			<HomeEventTabs categoryId={selectedCategoryId} />
			<HomeBenefits />
			<HomeOrganizerBanner />
		</div>
	);
};

export default Home;
