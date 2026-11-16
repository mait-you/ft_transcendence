import { useTranslation } from "react-i18next";

import EventCard from "@/components/events/EventCard";
import { Chip, ResultsState } from "@/components/ui";
import { useCategories, useEvents } from "@/hooks";

export const Home = () => {
	const { t } = useTranslation();
	const eventsState = useEvents();
	const categoriesState = useCategories();

	return (
		<div className="max-w-page m-auto flex flex-col items-center justify-center gap-6 text-center md:py-32">
			<Chip>{t("Home.badge")}</Chip>

			<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
				{t("Home.welcomeBack")}
			</h1>

			<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
				{t("Home.description")}
			</p>

			<ResultsState
				loading={categoriesState.loading}
				error={categoriesState.error ? { message: t("Home.categoriesError") } : null}
				isEmpty={categoriesState.categories.length === 0}
				emptyMessage={t("Home.categoriesEmpty")}
				layout="list"
				skeletonCount={4}
			>
				<section className="flex flex-wrap justify-center gap-2">
					{categoriesState.categories.map((category) => (
						<Chip key={category.id} variant="secondary">
							{category.categorie_name}
						</Chip>
					))}
				</section>
			</ResultsState>

			<ResultsState
				loading={eventsState.loading}
				error={eventsState.error ? { message: t("Home.eventsError") } : null}
				isEmpty={eventsState.events.length === 0}
				emptyMessage={t("Home.eventsEmpty")}
				layout="grid"
				skeletonClassName="h-100 w-75"
				skeletonCount={6}
			>
				<section className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
					{eventsState.events.slice(0, 12).map((event) => (
						<EventCard key={event.id} event={event} />
					))}
				</section>
			</ResultsState>
		</div>
	);
};

export default Home;
