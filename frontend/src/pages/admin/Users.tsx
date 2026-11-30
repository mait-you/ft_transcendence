import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import { useTranslation } from "react-i18next";

export const Users = () => {
	const { t } = useTranslation();

	return (
		<>
			<PageHeader
				badge={t("AdminUsers.headerBadge")}
				title={t("AdminUsers.headerTitle")}
				subtitle={t("AdminUsers.headerSubtitle")}
			/>
		</>
	);
};

export default Users;
