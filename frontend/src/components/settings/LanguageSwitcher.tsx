import { useTranslation } from "react-i18next";

import { Tabs } from "@heroui/react";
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
			selectedKey={language}
			isDisabled={isDisabled}
			onSelectionChange={(key) => {
				if ((key === "ar" || key === "fr" || key === "en") && key !== language) {
					(onChange ?? setLanguage)(key);
				}
			}}
			className="w-full"
		>
			<Tabs.ListContainer>
				<Tabs.List aria-label={t("LanguageSwitcher.language")}>
					{languages.map(({ id, label, ariaLabel }) => (
						<Tabs.Tab
							key={id}
							id={id}
							className="min-w-max whitespace-nowrap h-6 px-2 text-xs"
							aria-label={ariaLabel}
						>
							{label}
							<Tabs.Indicator />
						</Tabs.Tab>
					))}
				</Tabs.List>
			</Tabs.ListContainer>
		</Tabs>
	);
};
