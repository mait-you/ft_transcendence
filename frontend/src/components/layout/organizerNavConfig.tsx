import { ROUTES } from "@/constants";
import type { NavItem } from "@/components/layout/DashboardLayout";
import { LuLayoutDashboard, LuCalendarDays, LuCalendarPlus, LuTicket } from "react-icons/lu";

export const organizerLinks: NavItem[] = [
	{
		to: ROUTES.DASHBOARD,
		label: "overview",
		icon: <LuLayoutDashboard className="size-4" />,
	},
	{
		to: ROUTES.DASHBOARD_MY_EVENTS,
		label: "my events",
		icon: <LuCalendarDays className="size-4" />,
	},
	{
		to: ROUTES.DASHBOARD_CREATE_EVENT,
		label: "create event",
		icon: <LuCalendarPlus className="size-4" />,
	},
	{
		to: ROUTES.DASHBOARD_MY_TICKETS,
		label: "my tickets",
		icon: <LuTicket className="size-4" />,
	},
];
