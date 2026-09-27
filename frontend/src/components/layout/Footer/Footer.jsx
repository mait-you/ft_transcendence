import { Link } from "react-router-dom";
import { footerColumns, socialLinks } from "@/constants/footer";

const Footer = () => {
	return (
		<footer className="w-full border-t border-border-default bg-bg-tertiary">
			<div className="container-7xl mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-5">
				<div className="col-span-2">
					<Link
						to="/"
						className="font-display text-xl font-bold tracking-tight text-text-primary"
					>
						Event Platform
					</Link>

					<p className="mt-2 max-w-xs text-sm text-text-secondary">
						Discover, book, and manage events in one place.
					</p>
				</div>

				{footerColumns.map((column) => (
					<div key={column.title}>
						<h3 className="text-sm font-semibold text-text-default">{column.title}</h3>

						<ul className="mt-3 flex flex-col gap-2">
							{column.links.map((link) => (
								<li key={link.to}>
									<Link
										to={link.to}
										className="text-sm text-text-secondary transition-colors hover:text-text-primary"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>

			<div className="border-t border-border-default">
				<div className="container-7xl mx-auto flex flex-col-reverse items-center justify-between gap-4 px-4 py-6 md:flex-row">
					<p className="text-xs text-text-disabled">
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
								className="rounded-full p-2 text-icon-secondary transition-colors hover:bg-bg-tertiary hover:text-icon-primary"
							>
								<social.icon size={18} strokeWidth={"var(--icon-stroke-width)"} />
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
