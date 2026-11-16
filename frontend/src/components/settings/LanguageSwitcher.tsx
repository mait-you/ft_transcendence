import { useTranslation } from "react-i18next";

import { Tabs } from "@/components/ui";
import { useLanguage } from "@/hooks";

export const LanguageSwitcher = () => {
	const { t } = useTranslation();
	const { language, setLanguage } = useLanguage();

	const languages = [
		{ id: "ar", label: "AR", ariaLabel: "العربية" },
		{ id: "fr", label: "FR", ariaLabel: "Français" },
		{ id: "en", label: "EN", ariaLabel: "English" },
	];

	return (
		<Tabs
			variant="secondary"
			size="sm"
			radius="full"
			items={languages}
			label={t("LanguageSwitcher.language")}
			selectedKey={language}
			onSelectionChange={(key) => {
				if (key === "ar" || key === "fr" || key === "en") {
					setLanguage(key);
				}
			}}
			className="w-full"
		/>
	);
};
