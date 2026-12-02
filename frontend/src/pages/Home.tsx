import { useState } from "react";

import { HomeEventTabs } from "@/components/home/HomeEventTabs";
import { HomeHero } from "@/components/home/HomeHero";
import { useEventPage } from "@/hooks";
import type { EventFilters } from "@/types";

const UPCOMING_EVENTS_FILTERS: EventFilters = { upcoming: true };

export const Home = () => {
	const { events, loading, error } = useEventPage(UPCOMING_EVENTS_FILTERS, 1, 10);
	const [randomValue] = useState(() => Math.random());

	const RandomEvent =
		!error && events.length > 0 ? events[Math.floor(randomValue * events.length)] : null;

	return (
		<div className="max-w-page mx-auto flex flex-col w-full gap-12 px-4 py-6 ">
			<HomeHero event={RandomEvent} loading={loading} />
			<HomeEventTabs />
		</div>
	);
};

export default Home;
