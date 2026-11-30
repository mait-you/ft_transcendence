import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import {
	UsersToolbar,
	type RoleFilter,
	type StatusFilter,
} from "@/components/admin/users/UsersToolbar";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const Users = () => {
	const { t } = useTranslation();
	const [searchQuery, setSearchQuery] = useState("");
	const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

	return (
		<>
			<PageHeader
				badge={t("AdminUsers.headerBadge")}
				title={t("AdminUsers.headerTitle")}
				subtitle={t("AdminUsers.headerSubtitle")}
			/>

			<UsersToolbar
				searchQuery={searchQuery}
				onSearchChange={setSearchQuery}
				roleFilter={roleFilter}
				onRoleChange={setRoleFilter}
				statusFilter={statusFilter}
				onStatusChange={setStatusFilter}
			/>
		</>
	);
};

export default Users;
