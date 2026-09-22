import { Link } from 'react-router-dom';
import { footerColumns, socialLinks } from '@/constants/footer';

function Footer() {
	return (
		<footer className="fixed bottom-0 left-0 w-full border-t border-surface-200 bg-surface-100">
			<div className="container-7xl mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-5">
				<div className="col-span-2">
					<Link
						to="/"
						className="font-display text-xl font-bold tracking-tight text-primary-600"
					>
						Event Platform
					</Link>
					<p className="mt-2 max-w-xs text-sm text-surface-500">
						Discover, book, and manage events in one place.
					</p>
				</div>

				{footerColumns.map((column) => (
					<div key={column.title}>
						<h3 className="text-sm font-semibold text-surface-900">{column.title}</h3>
						<ul className="mt-3 flex flex-col gap-2">
							{column.links.map((link) => (
								<li key={link.to}>
									<Link
										to={link.to}
										className="text-sm text-surface-500 hover:text-primary-500"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>

			<div className="border-t border-surface-200">
				<div className="container-7xl mx-auto flex flex-col-reverse items-center justify-between gap-4 px-4 py-6 md:flex-row">
					<p className="text-xs text-surface-400">
						© Event Platform. All rights reserved.
					</p>

					<div className="flex items-center gap-1">
						{socialLinks.map((social) => (
							<a
								key={social.label}
								href={social.href}
								target="_blank"
								rel="noreferrer"
								aria-label={social.label}
								title={social.label}
								className="rounded-full p-2 text-surface-400 transition-colors hover:bg-surface-200 hover:text-primary-500"
							>
								<social.icon size={18} strokeWidth={1.75} />
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
