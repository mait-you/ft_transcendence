import Navbar from '../components/layout/Navbar/Navbar';

function MyTickets() {
	return (
		<div className="min-h-screen bg-surface-50">
			<Navbar role="guest" />

			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
					My Tickets
				</span>

				<h1 className="font-display text-3xl font-bold text-surface-900 md:text-5xl lg:text-6xl">
					Your tickets, all in one place
				</h1>

				<p className="max-w-md text-sm text-surface-500 md:text-base lg:text-lg">
					View your upcoming events and manage all the tickets you have purchased.
				</p>
			</div>
		</div>
	);
}

export default MyTickets;
