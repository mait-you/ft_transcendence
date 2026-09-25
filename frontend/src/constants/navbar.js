import { User, Bell, LogIn, Plus, Search, UserPlus } from "lucide-react";

import ROUTES from "./routes";

const navigationLinks = {
	guest: [{ label: "Discover", to: ROUTES.HOME }],

	user: [
		{ label: "Discover", to: ROUTES.HOME },
		{ label: "My Tickets", to: ROUTES.MY_TICKETS },
	],

	organizer: [
		{ label: "Discover", to: ROUTES.HOME },
		{ label: "My Tickets", to: ROUTES.MY_TICKETS },
		{ label: "Dashboard", to: ROUTES.DASHBOARD },
	],

	admin: [
		{ label: "Discover", to: ROUTES.HOME },
		{ label: "My Tickets", to: ROUTES.MY_TICKETS },
		{ label: "Admin Dashboard", to: ROUTES.ADMIN_DASHBOARD },
	],
};

const navigationActions = {
	guest: [
		{ type: "action", id: "search", icon: Search, label: "Search" },
		{ type: "link", label: "Log in", to: ROUTES.LOGIN, icon: LogIn },
		{
			type: "link",
			label: "Sign up",
			to: ROUTES.SIGNUP,
			icon: UserPlus,
			variant: "primary",
		},
	],

	user: [
		{ type: "action", id: "search", icon: Search, label: "Search" },
		{
			type: "action",
			id: "notifications",
			icon: Bell,
			label: "Notifications",
		},
		{
			type: "link",
			id: "profile",
			icon: User,
			label: "Profile",
			to: ROUTES.PROFILE,
			variant: "primary",
		},
	],

	organizer: [
		{ type: "action", id: "search", icon: Search, label: "Search" },
		{ type: "action", id: "create", icon: Plus, label: "Create event" },
		{
			type: "action",
			id: "notifications",
			icon: Bell,
			label: "Notifications",
		},
		{
			type: "link",
			id: "profile",
			icon: User,
			label: "Profile",
			to: ROUTES.PROFILE,
			variant: "primary",
		},
	],

	admin: [
		{ type: "action", id: "search", icon: Search, label: "Search" },
		{ type: "action", id: "create", icon: Plus, label: "Create event" },
		{
			type: "action",
			id: "notifications",
			icon: Bell,
			label: "Notifications",
		},
		{
			type: "link",
			id: "profile",
			icon: User,
			label: "Profile",
			to: ROUTES.PROFILE,
			variant: "primary",
		},
	],
};

export { navigationLinks, navigationActions };
