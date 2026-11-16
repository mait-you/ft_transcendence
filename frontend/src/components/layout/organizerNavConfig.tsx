import { ROUTES } from "@/constants";
import type { NavItem } from "@/components/layout/DashboardLayout";
import { LuLayoutDashboard, LuCalendarDays, LuCalendarPlus, LuTicket } from "react-icons/lu";

export const getOrganizerLinks = (t: (key: string) => string): NavItem[] => [
	{
		to: ROUTES.DASHBOARD,
		label: t("Sidebar.overview"),
		icon: <LuLayoutDashboard className="size-4" />,
	},
	{
		to: ROUTES.DASHBOARD_MY_EVENTS,
		label: t("Sidebar.myEvents"),
		icon: <LuCalendarDays className="size-4" />,
	},
	{
		to: ROUTES.DASHBOARD_CREATE_EVENT,
		label: t("Sidebar.createEvent"),
		icon: <LuCalendarPlus className="size-4" />,
	},
	{
		to: ROUTES.DASHBOARD_MY_TICKETS,
		label: t("Sidebar.myTickets"),
		icon: <LuTicket className="size-4" />,
	},
];
