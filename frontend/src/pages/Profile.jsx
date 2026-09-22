import Navbar from '../components/layout/Navbar/Navbar';

function Profile() {
	return (
		<div className="min-h-screen bg-surface-50">
			<Navbar role="user" />

			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
					My Profile
				</span>

				<h1 className="font-display text-3xl font-bold text-surface-900 md:text-5xl lg:text-6xl">
					Manage your profile
				</h1>

				<p className="max-w-md text-sm text-surface-500 md:text-base lg:text-lg">
					View and update your personal information, account settings, and preferences.
				</p>
			</div>
		</div>
	);
}

export default Profile;
