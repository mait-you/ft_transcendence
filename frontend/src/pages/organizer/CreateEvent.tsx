import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/dashboard/PageHeader";

export const CreateEvent = () => {
	const { t } = useTranslation();

	return (
		<>
			<PageHeader
				badge={t("CreateEvent.workspaceBadge")}
				title={t("CreateEvent.title")}
				subtitle={t("CreateEvent.subtitle")}
			/>
		</>
	);
};

export default CreateEvent;
