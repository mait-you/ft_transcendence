import type { TFunction } from "i18next";

import type { UserRole } from "@/types";

const ROLE_KEY_BY_ROLE: Record<UserRole, string> = {
	ADMIN: "AdminUsers.filters.roleAdmin",
	ORGANIZER: "AdminUsers.filters.roleOrganizer",
	USER: "AdminUsers.filters.roleUser",
	GUEST: "AdminUsers.filters.roleGuest",
};

export const getRoleLabel = (role: UserRole, t: TFunction): string => t(ROLE_KEY_BY_ROLE[role]);
