import { Link } from 'react-router-dom';

function NotFound() {
	return (
		<div className="bg-surface-50 min-h-screen flex flex-col items-center justify-center gap-6 p-4 md:p-8 lg:p-12">
			<h1 className="text-4xl md:text-6xl font-bold font-display text-surface-900">404</h1>
			<p className="text-sm md:text-base lg:text-lg text-surface-500">Page not found</p>
			<Link
				to="/"
				className="text-lg md:text-xl lg:text-2xl text-white px-6 py-3 bg-primary-500 rounded-xl shadow-md hover:bg-primary-600 transition-colors"
			>
				Go back Home
			</Link>
		</div>
	);
}

export default NotFound;
