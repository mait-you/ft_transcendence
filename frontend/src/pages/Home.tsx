import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import EventCard from "@/components/events/EventCard";
import EventFilterBar from "@/components/events/EventFilterBar";
import HomeCategories from "@/components/home/HomeCategories";
import HomeHero from "@/components/home/HomeHero";
import { Pagination, ResultsState } from "@/components/ui";
import { useCategories, useEventFilters, useEventPage } from "@/hooks";

export const Home = () => {
	const { t } = useTranslation();
	const categoriesState = useCategories();
	const filters = useEventFilters();
	const resultsRef = useRef<HTMLElement>(null);
	const [pagination, setPagination] = useState({ key: "", page: 1 });

	const filtersKey = JSON.stringify(filters.filters);
	const page = pagination.key === filtersKey ? pagination.page : 1;
	const setPage = (next: number) => setPagination({ key: filtersKey, page: next });

	const eventsState = useEventPage(filters.filters, page);
	const featuredState = useEventPage({ upcoming: true, sort: "start_date:asc" }, 1, 1);

	const scrollToResults = () =>
		resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

	const selectCategory = (id?: string) => {
		// Changing a filter changes filtersKey, so the page resets to 1.
		filters.setFilter("categoryId", id);
		scrollToResults();
	};

	const changePage = (next: number) => {
		setPage(next);
		scrollToResults();
	};

	return (
		<div className="mx-auto flex w-full max-w-page flex-col gap-12 px-4 py-6 md:gap-16 md:py-10">
			<HomeHero
				query={filters.state.q}
				location={filters.state.location}
				onQueryChange={(value) => filters.setFilter("q", value)}
				onLocationChange={(value) => filters.setFilter("location", value)}
				onSearch={() => {
					setPage(1);
					scrollToResults();
				}}
				event={featuredState.events[0]}
				eventLoading={featuredState.loading}
			/>

			<HomeCategories
				categories={categoriesState.categories}
				loading={categoriesState.loading}
				selectedId={filters.state.categoryId}
				onSelect={selectCategory}
			/>

			<section ref={resultsRef} className="flex scroll-mt-24 flex-col gap-4 text-start">
				<div className="flex flex-wrap items-end justify-between gap-2">
					<h2 className="font-display text-2xl font-bold text-default md:text-3xl">
						{t("Navbar.discover")}
					</h2>
					{!eventsState.loading && !eventsState.error && (
						<p className="text-sm text-secondary">
							{t("Home.showingEvents", { count: eventsState.meta.totalItems })}
						</p>
					)}
				</div>

				<div className="rounded-2xl border border-secondary bg-surface-raised p-3">
					<EventFilterBar
						state={filters.state}
						categories={categoriesState.categories}
						onChange={filters.setFilter}
						onClear={filters.reset}
					/>
				</div>

				<ResultsState
					loading={eventsState.loading}
					error={eventsState.error ? { message: t("Home.eventsError") } : null}
					isEmpty={eventsState.events.length === 0}
					emptyMessage={t("Home.eventsEmpty")}
					layout="grid"
					skeletonClassName="h-100 rounded-2xl sm:h-125"
					skeletonCount={6}
					onRetry={eventsState.refetch}
				>
					<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{eventsState.events.map((event) => (
							<EventCard key={event.id} event={event} />
						))}
					</div>
				</ResultsState>

				<div className="mt-4 flex justify-center">
					<Pagination
						page={page}
						totalPages={eventsState.meta.totalPages}
						onPageChange={changePage}
					/>
				</div>
			</section>
		</div>
	);
};

export default Home;
