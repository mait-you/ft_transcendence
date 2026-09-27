const Home = () => {
	return (
		<div className="bg-bg-default">
			<div className="flex flex-col items-center justify-center text-center gap-6 px-4 py-24 md:py-32">
				<span className="rounded-full bg-bg-primary-subdued px-3 py-1 text-xs font-medium text-text-primary">
					Now booking for 2026
				</span>

				<h1 className="font-display font-bold tracking-tight text-3xl text-text-default md:text-5xl lg:text-6xl">
					Find your next event
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					Discover, book, and manage your tickets in one place.
				</p>
			</div>
		</div>
	);
};

export default Home;
