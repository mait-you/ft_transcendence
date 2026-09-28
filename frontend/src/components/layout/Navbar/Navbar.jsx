import { useState } from "react";
import { Link } from "react-router-dom";
import { LuMenu, LuX } from "react-icons/lu";

import NavLink from "./NavLink";
import NavAction from "./NavAction";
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
			<nav className="sticky top-0 z-50 shadow border-border-default bg-bg-secondary/60  backdrop-blur rounded-b-md">
				<div className="mx-auto flex h-14 items-center justify-between px-3">
					<Link
						to={ROUTES.HOME}
						className="font-display text-xl font-bold tracking-tight text-text-primary"
					>
						Event Platform
					</Link>

					<div className="hidden items-center gap-6 sm:flex">
						{links.map((link) => (
							<NavLink key={link.to} link={link} />
						))}
					</div>

					<div className="hidden items-center gap-2 sm:flex">
						{actions.map((item) => (
							<NavAction
								key={item.id ?? item.to}
								item={item}
								onClick={() => handleAction(item.id)}
							/>
						))}
					</div>

					<button
						type="button"
						onClick={() => setIsMenuOpen((open) => !open)}
						className="rounded-md p-2 text-icon-default transition-colors hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-border-primary sm:hidden"
						aria-label={isMenuOpen ? "Close menu" : "Open menu"}
					>
						{isMenuOpen ? (
							<LuX size={20} strokeWidth={"var(--icon-stroke-width)"} />
						) : (
							<LuMenu size={20} strokeWidth={"var(--icon-stroke-width)"} />
						)}
					</button>
				</div>

				{isMenuOpen && (
					<div className="border-t border-border-default bg-bg-default xs:hidden">
						<div className="flex flex-col gap-1 p-4">
							{links.map((link) => (
								<NavLink key={link.to} link={link} mobile onClick={closeMenu} />
							))}

							<div className="my-2 border-t border-border-default" />

							{actions.map((item) => (
								<NavAction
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
			<SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
		</>
	);
};

export default Navbar;
