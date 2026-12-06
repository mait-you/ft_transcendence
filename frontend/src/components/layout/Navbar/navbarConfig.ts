import { ROUTES } from "@/constants";
import type { UserRole } from "@/types";

const navigationLinks = (t: (key: string) => string) => {
	const discover = {
		id: ROUTES.HOME,
		label: t("Navbar.discover"),
		ariaLabel: t("Navbar.discover"),
	};
	const myTickets = {
		id: ROUTES.MY_TICKETS,
		label: t("Navbar.myTickets"),
		ariaLabel: t("Navbar.myTickets"),
	};
	const dashboard = {
		id: ROUTES.DASHBOARD,
		label: t("Navbar.dashboard"),
		ariaLabel: t("Navbar.dashboard"),
	};
	const adminDashboard = {
		id: ROUTES.ADMIN_DASHBOARD,
		label: t("Navbar.dashboard"),
		ariaLabel: t("Navbar.adminDashboard"),
	};

	return {
		GUEST: [discover],
		USER: [discover, myTickets],
		ORGANIZER: [discover, dashboard],
		ADMIN: [discover, adminDashboard],
	} satisfies Record<UserRole, { id: string; label: string; ariaLabel: string }[]>;
};

export { navigationLinks };
