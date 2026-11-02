import { LuBell, LuLogIn, LuPlus, LuSearch, LuUserPlus, LuLogOut } from "react-icons/lu";
import i18n from "@/i18n";

import type { UserRole, NavLinkItem, NavActionItem } from "@/types";

import { ROUTES } from "@/constants";

const navigationLinks = (): Record<UserRole, NavLinkItem[]> => ({
	guest: [{ label: i18n.t("navigation.discover"), to: ROUTES.HOME }],

	user: [
		{ label: i18n.t("navigation.discover"), to: ROUTES.HOME },
		{ label: i18n.t("navigation.myTickets"), to: ROUTES.MY_TICKETS },
	],

	organizer: [
		{ label: i18n.t("navigation.discover"), to: ROUTES.HOME },
		{ label: i18n.t("navigation.myTickets"), to: ROUTES.MY_TICKETS },
		{ label: i18n.t("navigation.dashboard"), to: ROUTES.DASHBOARD },
	],

	admin: [
		{ label: i18n.t("navigation.discover"), to: ROUTES.HOME },
		{ label: i18n.t("navigation.myTickets"), to: ROUTES.MY_TICKETS },
		{ label: i18n.t("navigation.adminDashboard"), to: ROUTES.ADMIN_DASHBOARD },
	],
});

const navigationActions = (): Record<UserRole, NavActionItem[]> => ({
	guest: [
		{ type: "action", id: "search", icon: LuSearch, label: i18n.t("navigation.search") },
		{ type: "link", label: i18n.t("navigation.login"), to: ROUTES.LOGIN, icon: LuLogIn },
		{
			type: "link",
			label: i18n.t("navigation.signup"),
			to: ROUTES.SIGNUP,
			icon: LuUserPlus,
			variant: "primary",
		},
	],

	user: [
		{ type: "action", id: "search", icon: LuSearch, label: i18n.t("navigation.search") },
		{
			type: "action",
			id: "notifications",
			icon: LuBell,
			label: i18n.t("navigation.notifications"),
		},
		{
			type: "link",
			id: "profile",
			label: i18n.t("navigation.profile"),
			to: ROUTES.PROFILE,
			variant: "primary",
		},
		{
			type: "action",
			id: "logout",
			icon: LuLogOut,
			label: "Log out",
		},
	],

	organizer: [
		{ type: "action", id: "search", icon: LuSearch, label: i18n.t("navigation.search") },
		{ type: "action", id: "create", icon: LuPlus, label: i18n.t("navigation.createEvent") },
		{
			type: "action",
			id: "notifications",
			icon: LuBell,
			label: i18n.t("navigation.notifications"),
		},
		{
			type: "link",
			id: "profile",
			label: i18n.t("navigation.profile"),
			to: ROUTES.PROFILE,
			variant: "primary",
		},
		{
			type: "action",
			id: "logout",
			icon: LuLogOut,
			label: "Log out",
		},
	],

	admin: [
		{ type: "action", id: "search", icon: LuSearch, label: i18n.t("navigation.search") },
		{ type: "action", id: "create", icon: LuPlus, label: i18n.t("navigation.createEvent") },
		{
			type: "action",
			id: "notifications",
			icon: LuBell,
			label: i18n.t("navigation.notifications"),
		},
		{
			type: "link",
			id: "profile",
			label: i18n.t("navigation.profile"),
			to: ROUTES.PROFILE,
			variant: "primary",
		},
		{
			type: "action",
			id: "logout",
			icon: LuLogOut,
			label: "Log out",
		},
	],
});

export { navigationLinks, navigationActions };
