import Navbar from '../components/layout/Navbar/Navbar';
import Footer from '../components/layout/Footer/Footer';

function Home() {
	return (
		<div className="min-h-screen bg-surface-50">
			<Navbar role="user" />

			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
					Now booking for 2026
				</span>

				<h1 className="font-display text-3xl font-bold text-surface-900 md:text-5xl lg:text-6xl">
					Find your next event
				</h1>

				<p className="max-w-md text-sm text-surface-500 md:text-base lg:text-lg">
					Discover, book, and manage your tickets in one place.
				</p>
			</div>
			<Footer />
		</div>
	);
}

export default Home;
