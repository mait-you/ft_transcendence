import { Link } from 'react-router-dom';

function Profile() {
	const user = {
		username: 'Enoki',
		email: 'enoki@email.com',
	};

	return (
		<div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-surface-50 p-4 md:p-8 lg:p-12">
			<h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-display text-surface-900">
				{user.username}
			</h1>
			<p className="text-sm md:text-base lg:text-lg text-surface-500">
				{user.email}
			</p>
			<Link
				to="/"
				className="text-lg md:text-xl lg:text-2xl text-white px-6 py-3 bg-primary-500 rounded-xl shadow-md hover:bg-primary-600 transition-colors"
			>
				Back to Home
			</Link>
		</div>
	);
}

export default Profile;
