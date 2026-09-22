import Navbar from '../../components/layout/Navbar/Navbar';

function NotFound() {
	return (
		<div className="min-h-screen bg-surface-50">
			<Navbar role="guest" />

			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
					Error 404
				</span>

				<h1 className="font-display text-3xl font-bold text-surface-900 md:text-5xl lg:text-6xl">
					Page not found
				</h1>

				<p className="max-w-md text-sm text-surface-500 md:text-base lg:text-lg">
					The page you are looking for does not exist or may have been moved.
				</p>
			</div>
		</div>
	);
}

export default NotFound;
