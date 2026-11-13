import { useState } from "react";
import { Popover } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuBell, LuSlidersHorizontal, LuLogIn, LuSearch, LuUserPlus } from "react-icons/lu";
import { useLocation, useNavigate } from "react-router-dom";

import logo from "@/assets/logo.svg";
import { EventSearchModal } from "@/components/events/EventSearchModal";
import { PreferenceControls } from "@/components/settings/PreferenceControls";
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

	const userRole = user?.user_role ?? "GUEST";
	const links = navigationLinks()[userRole];

	return (
		<>
			<nav className="sticky top-0 z-sticky shadow-raised bg-surface-sunken backdrop-blur">
				<div className="mx-auto flex max-w-page items-center justify-between p-3">
					<Button variant="ghost" onClick={() => navigate(ROUTES.HOME)}>
						<span className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-primary">
							<img src={logo} alt="" className="size-8" />
							{t("common.brandName")}
						</span>
					</Button>

					<Tabs
						fitContent
						items={links}
						variant="default"
						selectedKey={location.pathname}
						onSelectionChange={(key) => navigate(String(key))}
						className="hidden md:flex"
					/>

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
							<>
								<Popover>
									<Button
										variant="ghost-soft"
										isIconOnly
										aria-label={t("navigation.preferences")}
									>
										<LuSlidersHorizontal size={18} />
									</Button>

									<Popover.Content
										placement="bottom end"
										className="rounded-lg bg-surface-sunken"
									>
										<Popover.Dialog
											aria-label={t("navigation.preferences")}
											className="grid w-48 gap-3 p-3"
										>
											<PreferenceControls />
										</Popover.Dialog>
									</Popover.Content>
								</Popover>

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
							</>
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
					</div>
				</div>

				<EventSearchModal open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
			</nav>
			<nav className="fixed inset-x-0 bottom-0 z-sticky flex h-16 items-center  px-3 md:hidden">
				<Tabs
					items={links}
					variant="tertiary"
					selectedKey={location.pathname}
					onSelectionChange={(key) => navigate(String(key))}
					className="w-full"
				/>
			</nav>
		</>
	);
};

export default Navbar;
