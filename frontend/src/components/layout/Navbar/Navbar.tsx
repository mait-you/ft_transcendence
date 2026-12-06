import { Modal, Popover, Tabs } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuSlidersHorizontal, LuLogIn, LuSearch, LuUserPlus } from "react-icons/lu";
import { useLocation, useNavigate } from "react-router-dom";

import logo from "@/assets/logo.svg";
import { EventSearchModal } from "@/components/events/EventSearchModal";
import { NotificationBell } from "@/components/notifications";
import { PreferenceControls } from "@/components/settings";
import { Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";

import { navigationLinks } from "./navbarConfig";
import { ProfileMenu } from "./ProfileMenu";

const Navbar = () => {
	const { user, isLoading } = useAuth();
	const { t } = useTranslation();
	const navigate = useNavigate();
	const location = useLocation();

	const userRole = user?.user_role ?? "GUEST";
	const links = navigationLinks(t)[userRole];
	const navigationTabs = links.map(({ id, label, ariaLabel }) => (
		<Tabs.Tab
			key={id}
			id={id}
			aria-label={ariaLabel}
			className="min-w-max px-3 whitespace-nowrap md:w-auto"
		>
			{label}
			<Tabs.Indicator />
		</Tabs.Tab>
	));
	const isDashboard =
		location.pathname.startsWith(ROUTES.ADMIN_DASHBOARD) ||
		location.pathname.startsWith(ROUTES.DASHBOARD);

	return (
		<>
			<nav className="sticky top-0 z-sticky shadow-raised bg-surface-sunken backdrop-blur">
				<div
					className={`mx-auto flex items-center justify-between ${isDashboard ? "p-3 md:px-12 md:py-3" : "max-w-page p-3"}`}
				>
					<Button variant="ghost" onClick={() => navigate(ROUTES.HOME)}>
						<span className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-primary">
							<img src={logo} alt="" className="size-8" />
							{t("Navbar.brandName")}
						</span>
					</Button>

					<Tabs
						variant="secondary"
						selectedKey={location.pathname}
						onSelectionChange={(key) => navigate(String(key))}
						className="hidden md:flex"
					>
						<Tabs.ListContainer className="w-fit">
							<Tabs.List>{navigationTabs}</Tabs.List>
						</Tabs.ListContainer>
					</Tabs>

					<div className="inline-flex items-center gap-2">
						<Modal>
							<Button variant="ghost-soft" isIconOnly>
								<LuSearch className="size-5" />
							</Button>

							<EventSearchModal />
						</Modal>

						{userRole === "GUEST" ? (
							!isLoading && (
								<>
									<Popover>
										<Button variant="ghost-soft" isIconOnly>
											<LuSlidersHorizontal className="size-5" />
										</Button>

										<Popover.Content
											placement="bottom end"
											className="rounded-lg bg-surface-sunken"
										>
											<Popover.Dialog className="grid w-48 gap-3 p-3">
												<PreferenceControls />
											</Popover.Dialog>
										</Popover.Content>
									</Popover>

									<Button
										variant="outline"
										size="sm"
										onClick={() => navigate(ROUTES.LOGIN)}
									>
										<LuLogIn className="size-4 rtl:-scale-x-100" />
										<span className="hidden md:inline">
											{t("Navbar.login")}
										</span>
									</Button>

									<Button
										variant="primary"
										size="sm"
										onClick={() => navigate(ROUTES.SIGNUP)}
									>
										<LuUserPlus className="size-4" />
										<span className="hidden md:inline">
											{t("Navbar.signup")}
										</span>
									</Button>
								</>
							)
						) : (
							<NotificationBell />
						)}

						{user && <ProfileMenu user={user} />}
					</div>
				</div>
			</nav>
			<nav className="fixed inset-x-0 bottom-0 z-sticky flex h-14 items-center px-2 md:hidden">
				<Tabs
					selectedKey={location.pathname}
					onSelectionChange={(key) => navigate(String(key))}
					className="w-full"
				>
					<Tabs.ListContainer>
						<Tabs.List>{navigationTabs}</Tabs.List>
					</Tabs.ListContainer>
				</Tabs>
			</nav>
		</>
	);
};

export default Navbar;
