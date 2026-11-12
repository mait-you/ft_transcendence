import { useState } from "react";
import { LuBell, LuLogIn, LuMenu, LuSearch, LuUserPlus, LuX } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

import logo from "@/assets/logo.svg";
import { EventSearchModal } from "@/components/events/EventSearchModal";
import { Button, Tabs } from "@/components/ui";
import { ROUTES } from "@/constants";
import type { MeUser } from "@/types";

import { navigationLinks } from "./navbarConfig";
import { ProfileMenu } from "./ProfileMenu";

interface NavbarProps {
	user: MeUser | null;
}

const Navbar = ({ user }: NavbarProps) => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const location = useLocation();
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const userRole = user?.user_role ?? "GUEST";
	const links = navigationLinks()[userRole];

	return (
		<nav className="sticky top-0 z-sticky shadow-raised bg-surface-sunken backdrop-blur">
			<div className="mx-auto flex max-w-page items-center justify-between p-3">
				<Button variant="ghost" onClick={() => navigate(ROUTES.HOME)}>
					<span className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-primary">
						<img src={logo} alt="" className="size-8" />
						{t("common.brandName")}
					</span>
				</Button>

				<div className="hidden md:flex">
					<Tabs
						fitContent
						items={links}
						variant="default"
						selectedKey={location.pathname}
						onSelectionChange={(key) => navigate(String(key))}
					/>
				</div>

				<div className="inline-flex items-center gap-2">
					<Button
						variant="ghost-soft"
						isIconOnly
						aria-label={t("navigation.search")}
						onClick={() => setIsSearchOpen(true)}
					>
						<LuSearch size={18} />
					</Button>

					{userRole === "GUEST" ? (
						<div className="hidden sm:inline-flex items-center gap-2">
							<Button
								variant="outline"
								size="sm"
								onClick={() => navigate(ROUTES.LOGIN)}
							>
								<LuLogIn size={16} aria-hidden />
								{t("navigation.login")}
							</Button>

							<Button
								variant="primary"
								size="sm"
								onClick={() => navigate(ROUTES.SIGNUP)}
							>
								<LuUserPlus size={16} aria-hidden />
								{t("navigation.signup")}
							</Button>
						</div>
					) : (
						<Button
							variant="ghost-soft"
							isIconOnly
							aria-label={t("navigation.notifications")}
						>
							<LuBell size={18} />
						</Button>
					)}

					{user && <ProfileMenu user={user} />}

					<Button
						variant="ghost-soft"
						isIconOnly
						aria-label={
							isMenuOpen ? t("navigation.closeMenu") : t("navigation.openMenu")
						}
						onClick={() => setIsMenuOpen((prev) => !prev)}
						className="md:hidden"
					>
						{isMenuOpen ? <LuX size={20} /> : <LuMenu size={20} />}
					</Button>
				</div>
			</div>

			{isMenuOpen && (
				<div className="border-t-thin border-default bg-surface-sunken p-4 md:hidden">
					<div className="flex flex-col gap-2">
						{links.map((link) => (
							<Button
								key={link.id}
								variant={location.pathname === link.id ? "primary" : "ghost"}
								onClick={() => {
									setIsMenuOpen(false);
									navigate(link.id);
								}}
								className="w-full justify-start text-start"
							>
								{link.label}
							</Button>
						))}

						{userRole === "GUEST" && (
							<div className="mt-2 flex flex-col gap-2 border-t-thin border-default pt-3 sm:hidden">
								<Button
									variant="outline"
									onClick={() => {
										setIsMenuOpen(false);
										navigate(ROUTES.LOGIN);
									}}
									className="w-full justify-center"
								>
									<LuLogIn size={16} aria-hidden />
									{t("navigation.login")}
								</Button>

								<Button
									variant="primary"
									onClick={() => {
										setIsMenuOpen(false);
										navigate(ROUTES.SIGNUP);
									}}
									className="w-full justify-center"
								>
									<LuUserPlus size={16} aria-hidden />
									{t("navigation.signup")}
								</Button>
							</div>
						)}
					</div>
				</div>
			)}

			<EventSearchModal open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
		</nav>
	);
};

export default Navbar;
