import { Link } from "react-router-dom";
import { footerColumns, socialLinks } from "@/constants/footer";

const Footer = () => {
	return (
		<footer className="w-full border-t border-border-default bg-bg-tertiary">
			<div className="grid grid-cols-2 sm:grid-cols-5 gap-8 px-4 py-8 ">
				<div className="col-span-2">
					<Link to="/" className="font-display text-xl font-bold tracking-tight text-text-primary">
						Event Platform
					</Link>

					<p className="mt-2 text-sm text-text-secondary">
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
				<div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 px-4 py-6">
					<p className="text-xs text-text-disabled">© Event Platform. All rights reserved.</p>

					<div className="flex items-center gap-1">
						{socialLinks.map((social) => (
							<a
								key={social.label}
								href={social.href}
								target="_blank"
								aria-label={social.label}
								title={social.label}
								className="p-2 text-icon-secondary transition-colors hover:text-icon-primary"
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
