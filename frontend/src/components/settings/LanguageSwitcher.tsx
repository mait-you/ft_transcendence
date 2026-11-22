import { useTranslation } from "react-i18next";

import { Tabs } from "@/components/ui";
import { useLanguage } from "@/hooks";
import type { Language } from "@/contexts/LanguageContext";

interface LanguageSwitcherProps {
	isDisabled?: boolean;
	onChange?: (language: Language) => void;
}

export const LanguageSwitcher = ({ isDisabled, onChange }: LanguageSwitcherProps) => {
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
			isDisabled={isDisabled}
			onSelectionChange={(key) => {
				if ((key === "ar" || key === "fr" || key === "en") && key !== language) {
					(onChange ?? setLanguage)(key);
				}
			}}
			className="w-full"
		/>
	);
};
