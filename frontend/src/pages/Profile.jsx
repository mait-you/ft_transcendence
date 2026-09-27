const Profile = () => {
	return (
		<div className="bg-bg-secondary">
			<div className="container-7xl mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<span className="rounded-full bg-bg-primary-subdued px-3 py-1 text-xs font-medium text-text-primary">
					My Profile
				</span>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					Manage your profile
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					View and update your personal information, account settings, and preferences.
				</p>
			</div>
		</div>
	);
};

export default Profile;
