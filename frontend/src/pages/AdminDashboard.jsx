import Navbar from '../components/layout/Navbar/Navbar';

function AdminDashboard() {
	return (
		<div className="min-h-screen bg-surface-50">
			<Navbar role="guest" />

			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
					Admin Dashboard
				</span>

				<h1 className="font-display text-3xl font-bold text-surface-900 md:text-5xl lg:text-6xl">
					Manage your platform
				</h1>

				<p className="max-w-md text-sm text-surface-500 md:text-base lg:text-lg">
					Manage users, events, and platform activity from one place.
				</p>
			</div>
		</div>
	);
}

export default AdminDashboard;
