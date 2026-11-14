import { useTranslation } from "react-i18next";

import EventCard from "@/components/events/EventCard";
import { Alert, Chip } from "@/components/ui";
import { useCategories, useEvents } from "@/hooks";

export const Home = () => {
	const { t } = useTranslation();
	const eventsState = useEvents();
	const categoriesState = useCategories();

	let eventsMessage: string | null = null;

	switch (true) {
		case eventsState.loading:
			eventsMessage = t("Home.eventsLoading");
			break;

		case Boolean(eventsState.error):
			eventsMessage = t("Home.eventsError");
			break;

		case eventsState.events.length === 0:
			eventsMessage = t("Home.eventsEmpty");
			break;
	}

	let categoriesMessage: string | null = null;

	switch (true) {
		case categoriesState.loading:
			categoriesMessage = t("Home.categoriesLoading");
			break;
		case Boolean(categoriesState.error):
			categoriesMessage = t("Home.categoriesError");
			break;
		case categoriesState.categories.length === 0:
			categoriesMessage = t("Home.categoriesEmpty");
			break;
	}

	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Chip>{t("Home.badge")}</Chip>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					{t("Home.welcomeBack")}
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					{t("Home.description")}
				</p>

				{categoriesMessage && (
					<Alert variant={categoriesState.error ? "warning" : "primary"}>
						{categoriesMessage}
					</Alert>
				)}

				<div className="flex flex-wrap justify-center gap-2">
					{categoriesState.categories.map((category) => (
						<Chip key={category.id} variant="secondary">
							{category.categorie_name}
						</Chip>
					))}
				</div>

				{eventsMessage && (
					<Alert variant={eventsState.error ? "warning" : "primary"}>
						{eventsMessage}
					</Alert>
				)}

				{!eventsMessage && (
					<section className="grid w-full max-w-5xl grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
						{eventsState.events.slice(0, 12).map((event) => (
							<EventCard key={event.id} event={event} />
						))}
					</section>
				)}
			</div>
		</div>
	);
};

export default Home;
