import Avatar from "@/components/ui/Avatar/Avatar";

const Home = () => {
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-bg-primary-subdued px-3 py-1 text-xs font-medium text-text-primary">
					Home
				</span>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					Welcome back
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					Search for what you need, or start exploring the platform.
				</p>
			</div>
		</div>
	);
};

export default Home;
