import { useTranslation } from "react-i18next";

import { Tabs } from "@/components/ui";

export const LanguageSwitcher = () => {
	const { t, i18n } = useTranslation();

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
			label={t("common.language", { defaultValue: "Language" })}
			selectedKey={i18n.resolvedLanguage ?? "en"}
			onSelectionChange={(key) => {
				const language = String(key);
				localStorage.setItem("app-lang", language);
				void i18n.changeLanguage(language);
			}}
			className="w-full"
		/>
	);
};
