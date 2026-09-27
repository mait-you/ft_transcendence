const Dashboard = () => {
	return (
		<div className="min-h-screen bg-bg-secondary">
			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-bg-primary-subdued px-3 py-1 text-xs font-medium text-text-primary">
					Dashboard
				</span>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					Welcome to your dashboard
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					Manage your tickets, discover upcoming events, and keep track of your
					activities.
				</p>
			</div>
		</div>
	);
};

export default Dashboard;

