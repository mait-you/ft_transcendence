import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

import NavigationLink from "./NavigationLink";
import NavigationAction from "./NavigationAction";
import SearchBar from "@/components/ui/SearchBar";

import ROUTES from "@/constants/routes";
import { navigationLinks, navigationActions } from "@/constants/navbar";

const Navbar = ({ role = "guest" }) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isSearchOpen, setIsSearchOpen] = useState(false);

	const links = navigationLinks[role] ?? navigationLinks.guest;
	const actions = navigationActions[role] ?? navigationActions.guest;

	const closeMenu = () => setIsMenuOpen(false);
	const handleAction = (id) => {
		if (id == "search") setIsSearchOpen(true);

		console.log(`open ${id}`);
	};

	return (
		<>
			<nav className="sticky top-0 z-50 border-b border-surface-200 bg-surface-0/80 backdrop-blur">
				<div className="mx-auto flex h-14 items-center justify-between px-3">
					<Link
						to={ROUTES.HOME}
						className="font-display text-xl font-bold tracking-tight text-primary-600"
					>
						Event Platform
					</Link>

					<div className="hidden items-center gap-6 xs:flex">
						{links.map((link) => (
							<NavigationLink key={link.to} link={link} />
						))}
					</div>

					<div className="hidden items-center gap-2 xs:flex">
						{actions.map((item) => (
							<NavigationAction
								key={item.id ?? item.to}
								item={item}
								onClick={() => handleAction(item.id)}
							/>
						))}
					</div>

					<button
						type="button"
						onClick={() => setIsMenuOpen((open) => !open)}
						className="p-2 xs:hidden"
						aria-label={isMenuOpen ? "Close menu" : "Open menu"}
					>
						{isMenuOpen ? <X /> : <Menu />}
					</button>
				</div>

				{isMenuOpen && (
					<div className="border-t border-surface-200 xs:hidden">
						<div className="flex flex-col gap-1 p-4">
							{links.map((link) => (
								<NavigationLink
									key={link.to}
									link={link}
									mobile
									onClick={closeMenu}
								/>
							))}

							<div className="my-2 border-t border-surface-200" />

							{actions.map((item) => (
								<NavigationAction
									key={item.id ?? item.to}
									item={item}
									mobile
									onClick={() => {
										handleAction(item.id);
										closeMenu();
									}}
								/>
							))}
						</div>
					</div>
				)}
			</nav>
			<SearchBar
				isOpen={isSearchOpen}
				onClose={() => setIsSearchOpen(false)}
			/>
		</>
	);
};

export default Navbar;
