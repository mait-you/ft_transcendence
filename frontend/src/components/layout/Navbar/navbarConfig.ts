import i18n from "@/i18n";

import { ROUTES } from "@/constants";

import type { UserRole } from "@/types";
import type { TabItem } from "@/components/ui";

const navigationLinks = (): Record<UserRole, TabItem[]> => {
	const discover = {
		id: ROUTES.HOME,
		label: i18n.t("navigation.discover"),
		ariaLabel: i18n.t("navigation.discover"),
	};
	const myTickets = {
		id: ROUTES.MY_TICKETS,
		label: i18n.t("navigation.myTickets"),
		ariaLabel: i18n.t("navigation.myTickets"),
	};
	const dashboard = {
		id: ROUTES.DASHBOARD,
		label: i18n.t("navigation.dashboard"),
		ariaLabel: i18n.t("navigation.dashboard"),
	};
	const adminDashboard = {
		id: ROUTES.ADMIN_DASHBOARD,
		label: i18n.t("navigation.adminDashboard"),
		ariaLabel: i18n.t("navigation.adminDashboard"),
	};

	return {
		GUEST: [discover],
		USER: [discover, myTickets],
		ORGANIZER: [discover, myTickets, dashboard],
		ADMIN: [discover, myTickets, adminDashboard],
	};
};

export { navigationLinks };
