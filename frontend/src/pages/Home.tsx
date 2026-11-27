import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuChevronLeft, LuChevronRight, LuSearch } from "react-icons/lu";

import EventCard from "@/components/events/EventCard";
import EventFilterBar from "@/components/events/EventFilterBar";
import { Button, Chip, Pagination, ResultsState, SearchField } from "@/components/ui";
import { useCategories, useEventFilters, useEventPage } from "@/hooks";

export const Home = () => {
	const { t } = useTranslation();
	const categoriesState = useCategories();
	const filters = useEventFilters();
	const [pagination, setPagination] = useState({ key: "", page: 1 });

	const filtersKey = JSON.stringify(filters.filters);
	const page = pagination.key === filtersKey ? pagination.page : 1;
	const setPage = (next: number) => setPagination({ key: filtersKey, page: next });

	const eventsState = useEventPage(filters.filters, page);

	return (
		<div className="mx-auto flex w-full max-w-page flex-col items-center justify-center gap-6 px-4 py-6 md:py-32">
			<Chip>{t("Home.badge")}</Chip>

			<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
				{t("Home.welcomeBack")}
			</h1>

			<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
				{t("Home.description")}
			</p>

			<section className="w-full text-start">
				<div className="mt-4 flex flex-col gap-3">
					<div className="flex flex-wrap items-center gap-2">
						<SearchField
							value={filters.state.q}
							onChange={(value) => filters.setFilter("q", value.slice(0, 255))}
							placeholder={t("Home.searchPlaceholder")}
							aria-label={t("Home.searchPlaceholder")}
							className="min-w-60 flex-1"
						/>
						<Button
							type="button"
							size="sm"
							onClick={() => {
								setPage(1);
								eventsState.refetch();
							}}
							className="inline-flex items-center gap-1"
						>
							<LuSearch className="size-4" />
							{t("Home.search")}
						</Button>
					</div>

					<div className="flex flex-wrap items-center gap-2">
						<EventFilterBar
							state={filters.state}
							categories={categoriesState.categories}
							onChange={filters.setFilter}
							onClear={filters.reset}
						/>
						<div className="ms-auto flex items-center gap-2">
							<Button
								type="button"
								size="sm"
								variant="secondary"
								isIconOnly
								isDisabled={page <= 1}
								onClick={() => setPage(page - 1)}
								aria-label={t("Pagination.previous")}
							>
								<LuChevronLeft className="size-4" />
							</Button>
							<Button
								type="button"
								size="sm"
								variant="secondary"
								isIconOnly
								isDisabled={page >= eventsState.meta.totalPages}
								onClick={() => setPage(page + 1)}
								aria-label={t("Pagination.next")}
							>
								<LuChevronRight className="size-4" />
							</Button>
						</div>
					</div>

					{!eventsState.loading && !eventsState.error && (
						<p className="px-2 text-sm text-text-secondary">
							{t("Home.showingEvents", { count: eventsState.meta.totalItems })}
						</p>
					)}
				</div>

				<ResultsState
					loading={eventsState.loading}
					error={eventsState.error ? { message: t("Home.eventsError") } : null}
					isEmpty={eventsState.events.length === 0}
					emptyMessage={t("Home.eventsEmpty")}
					layout="grid"
					skeletonClassName="h-100 w-75"
					skeletonCount={6}
					onRetry={eventsState.refetch}
				>
					<section className="grid grid-cols-1 gap-6 py-4 sm:grid-cols-2 lg:grid-cols-3">
						{eventsState.events.map((event) => (
							<EventCard key={event.id} event={event} />
						))}
					</section>
				</ResultsState>

				<div className="mt-6 flex justify-center">
					<Pagination
						page={page}
						totalPages={eventsState.meta.totalPages}
						onPageChange={setPage}
					/>
				</div>
			</section>
		</div>
	);
};

export default Home;
