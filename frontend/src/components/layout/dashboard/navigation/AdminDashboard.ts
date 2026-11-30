import { createElement } from "react";
import { LuLayoutDashboard, LuActivity } from "react-icons/lu";

import { ROUTES } from "@/constants";
import type { NavItem } from "@/components/layout/dashboard/DashboardLayout";

export const getAdminLinks = (t: (key: string) => string): NavItem[] => [
	{
		to: ROUTES.ADMIN_DASHBOARD,
		label: t("Sidebar.overview"),
		icon: createElement(LuLayoutDashboard, { className: "size-4" }),
	},
	{
		to: ROUTES.SYSTEM_STATUS,
		label: t("Sidebar.systemStatus"),
		icon: createElement(LuActivity, { className: "size-4" }),
	},
];
