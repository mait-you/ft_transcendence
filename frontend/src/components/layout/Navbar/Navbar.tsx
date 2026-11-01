import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuMenu, LuX } from "react-icons/lu";

import NavLink from "./NavLink";
import NavAction from "./NavAction";

import { Button, LanguageSwitcher } from "@/components/ui";
import EventSearchModal from "@/components/events/EventSearchModal";

import { ROUTES } from "@/constants";
import { navigationLinks, navigationActions } from "./navbarConfig";

import type { UserRole } from "@/types";

import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
	role?: UserRole;
}

const Navbar = ({ role = "guest" }: NavbarProps) => {
	const { t } = useTranslation();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const { logout } = useAuth();
	const navigate = useNavigate();

	const links = navigationLinks()[role];
	const actions = navigationActions()[role];

	const closeMenu = () => setIsMenuOpen(false);
	const closeSearch = () => setIsSearchOpen(false);

	const handleAction = async (id?: string) => {
		if (id === "search") setIsSearchOpen(true);
		// TODO: Implement notifications action
		// TODO: Implement create action
		if (id === "logout") {
			await logout();
			navigate(ROUTES.LOGIN);
		}
	};

	return (
		<>
			<nav className="sticky top-0 z-50 border-b-thin border-border-default bg-bg-secondary/60 backdrop-blur rounded-b-md shadow-sm">
				<div className="mx-auto flex h-14 items-center justify-between px-3">
					<Link
						to={ROUTES.HOME}
						className="font-display text-xl font-bold tracking-tight text-text-primary"
					>
						{t("common.brandName")}
					</Link>

					<div className="hidden items-center gap-6 sm:flex">
						{links.map((link) => (
							<NavLink key={link.to} link={link} />
						))}
					</div>

					<div className="hidden items-center gap-2 sm:flex">
						<LanguageSwitcher />
						{actions.map((item) => (
							<NavAction
								key={item.id ?? item.to}
								item={item}
								onClick={() => handleAction(item.id)}
							/>
						))}
					</div>

					<Button
						variant="secondary"
						size="sm"
						iconOnly
						onClick={() => setIsMenuOpen((open) => !open)}
						title={isMenuOpen ? t("navigation.closeMenu") : t("navigation.openMenu")}
						className="sm:hidden"
					>
						{isMenuOpen ? (
							<LuX className="size-icon-md" strokeWidth="var(--icon-stroke-width)" />
						) : (
							<LuMenu
								className="size-icon-md"
								strokeWidth="var(--icon-stroke-width)"
							/>
						)}
					</Button>
				</div>

				{isMenuOpen && (
					<div className="border-t-thin border-border-default bg-bg-default sm:hidden">
						<div className="flex flex-col gap-1 p-4">
							{links.map((link) => (
								<NavLink key={link.to} link={link} mobile onClick={closeMenu} />
							))}

							<div className="my-2 border-t-thin border-border-default" />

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

							<div className="my-2 border-t-thin border-border-default" />

							<LanguageSwitcher />
						</div>
					</div>
				)}
			</nav>
			{isSearchOpen && <EventSearchModal open={isSearchOpen} onClose={closeSearch} />}
		</>
	);
};

export default Navbar;
