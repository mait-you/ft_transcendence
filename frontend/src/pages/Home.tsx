import { useState } from "react";
import { Input, Label, TextField } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { HomeBenefits } from "@/components/home/HomeBenefits";
import { HomeCategories } from "@/components/home/HomeCategories";
import { HomeEventTabs } from "@/components/home/HomeEventTabs";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeOrganizerBanner } from "@/components/home/HomeOrganizerBanner";
import { EventFilterBar } from "@/components/events/EventFilterBar";
import { useCategories, useEventFilters, useEventPage } from "@/hooks";
import type { EventFilters } from "@/types";

const UPCOMING_EVENTS_FILTERS: EventFilters = { upcoming: true };

export const Home = () => {
	const { t } = useTranslation();
	const { events, loading, error } = useEventPage(UPCOMING_EVENTS_FILTERS, 1, 10);
	const [randomValue] = useState(() => Math.random());
	const filters = useEventFilters();
	const categoriesState = useCategories();

	const RandomEvent =
		!error && events.length > 0 ? events[Math.floor(randomValue * events.length)] : null;

	return (
		<div className="max-w-page mx-auto flex flex-col w-full gap-12 px-4 py-12">
			<HomeHero event={RandomEvent} loading={loading} />
			<HomeCategories
				selectedId={filters.state.categoryId}
				onSelect={(id) => filters.setFilter("categoryId", id)}
			/>
			<div className="flex flex-col gap-3 rounded-2xl border border-secondary bg-surface-raised p-3">
				<TextField>
					<Label className="sr-only">{t("Home.search")}</Label>
					<Input
						type="search"
						value={filters.state.q}
						onChange={(event) => filters.setFilter("q", event.target.value)}
						placeholder={t("Home.searchPlaceholder")}
						className="h-11 border border-default"
					/>
				</TextField>
				<EventFilterBar
					state={filters.state}
					categories={categoriesState.categories}
					onChange={filters.setFilter}
					onClear={filters.reset}
				/>
			</div>
			<HomeEventTabs
				categoryId={filters.state.categoryId}
				advancedFilters={filters.filters}
				onClearDateRange={() => filters.setFilter("date", { kind: "any" })}
			/>
			<HomeBenefits />
			<HomeOrganizerBanner />
		</div>
	);
};

export default Home;
