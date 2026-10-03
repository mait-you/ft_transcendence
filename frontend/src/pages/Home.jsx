import { useMemo, useState } from "react";
import events from "@/data/events";
import EventCard from "@/components/events/EventCard";
import { Badge, Select } from "@/components/ui";

const CATEGORY_OPTIONS = [
	{ value: "all", label: "All Categories" },
	...Array.from(new Set(events.map((e) => e.categorie_name))).map((category) => ({
		value: category,
		label: category,
	})),
];

const Home = () => {
	const [selectedCategory, setSelectedCategory] = useState("all");

	const filteredEvents = useMemo(() => {
		if (selectedCategory === "all") return events.slice(0, 6);
		return events.filter((event) => event.categorie_name === selectedCategory);
	}, [selectedCategory]);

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

				<div className="flex w-full max-w-5xl items-center justify-between px-4 pt-4">
					<p className="text-sm font-medium text-text-secondary">
						Showing {filteredEvents.length} event{filteredEvents.length === 1 ? "" : "s"}
					</p>

					<div className="w-56 text-left">
						<Select
							size="sm"
							value={selectedCategory}
							onChange={(event) => setSelectedCategory(event.target.value)}
							options={CATEGORY_OPTIONS}
						/>
					</div>
				</div>

				<section className="grid w-full max-w-5xl grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
					{filteredEvents.map((event) => (
						<EventCard key={event.id} event={event} />
					))}
				</section>
			</div>
		</div>
	);
};

export default Home;
