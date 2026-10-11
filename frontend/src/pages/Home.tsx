import EventCard from "@/components/events/EventCard";
import { Badge } from "@/components/ui";
import useEvents from "@/hooks/useEvents";
import useCategories from "@/hooks/useCategories";

const Home = () => {
	const eventsState = useEvents();
	const categoriesState = useCategories();

	let eventsMessage: string | null = null;

	switch (true) {
		case eventsState.loading:
			eventsMessage = "Loading events...";
			break;

		case Boolean(eventsState.error):
			eventsMessage = eventsState.error;
			break;

		case eventsState.events.length === 0:
			eventsMessage = "No events available.";
			break;
	}

	let categoriesMessage: string | null = null;

	switch (true) {
		case categoriesState.loading:
			categoriesMessage = "Loading categories...";
			break;
		case Boolean(categoriesState.error):
			categoriesMessage = categoriesState.error;
			break;
		case categoriesState.categories.length === 0:
			categoriesMessage = "No categories available.";
			break;
	}

	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Badge>Home</Badge>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					Welcome back
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					Search for what you need, or start exploring the platform.
				</p>

				{categoriesMessage && <p>{categoriesMessage}</p>}

				<div className="flex flex-wrap justify-center gap-2">
					{categoriesState.categories.map((category) => (
						<Badge key={category.id} variant="secondary">
							{category.categorie_name}
						</Badge>
					))}
				</div>

				{eventsMessage && <p>{eventsMessage}</p>}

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
