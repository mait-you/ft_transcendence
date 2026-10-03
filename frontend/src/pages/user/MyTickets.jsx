import { Badge } from "@/components/ui";

const MyTickets = () => {
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Badge>My Tickets</Badge>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					Your tickets, all in one place
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					View your upcoming events and manage all the tickets you have purchased.
				</p>
			</div>
		</div>
	);
};

export default MyTickets;
