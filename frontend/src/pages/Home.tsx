import EventCard from "@/components/events/EventCard";
import { Badge } from "@/components/ui";
import useEvents from "@/hooks/useEvents";

const Home = () => {
	const { events, loading, error } = useEvents();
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

				{loading ? (
					<p>Loading events...</p>
				) : error ? (
					<p role="alert">{error}</p>
				) : events.length === 0 ? (
					<p>No events available.</p>
				) : (
					<section className="grid w-full max-w-5xl grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
						{events.slice(0, 6).map((event) => (
							<EventCard key={event.id} event={event} />
						))}
					</section>
				)}
			</div>
		</div>
	);
};

export default Home;
