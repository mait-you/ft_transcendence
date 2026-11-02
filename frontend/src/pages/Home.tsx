import EventCard from "@/components/events/EventCard";
import { Badge, Alert } from "@/components/ui";
import { useEvents, useCategories } from "@/hooks";
import { useTranslation } from "react-i18next";

export const Home = () => {
	const { t } = useTranslation();
	const eventsState = useEvents();
	const categoriesState = useCategories();

	let eventsMessage: string | null = null;

	switch (true) {
		case eventsState.loading:
			eventsMessage = t("home.events.loading");
			break;

		case Boolean(eventsState.error):
			eventsMessage = t("home.events.error");
			break;

		case eventsState.events.length === 0:
			eventsMessage = t("home.events.empty");
			break;
	}

	let categoriesMessage: string | null = null;

	switch (true) {
		case categoriesState.loading:
			categoriesMessage = t("home.categories.loading");
			break;
		case Boolean(categoriesState.error):
			categoriesMessage = t("home.categories.error");
			break;
		case categoriesState.categories.length === 0:
			categoriesMessage = t("home.categories.empty");
			break;
	}

	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Badge>{t("home.badge")}</Badge>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					{t("home.title")}
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					{t("home.description")}
				</p>

				{categoriesMessage && (
					<Alert
						variant={categoriesState.error ? "error" : "info"}
						role={categoriesState.error ? "alert" : undefined}
					>
						{categoriesMessage}
					</Alert>
				)}

				<div className="flex flex-wrap justify-center gap-2">
					{categoriesState.categories.map((category) => (
						<Badge key={category.id} variant="secondary">
							{category.categorie_name}
						</Badge>
					))}
				</div>

				{eventsMessage && (
					<Alert variant={eventsState.error ? "error" : "info"}>{eventsMessage}</Alert>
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
