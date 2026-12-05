import { useEffect } from "react";
import { toast } from "@heroui/react";
import { useTranslation } from "react-i18next";

import type { Language } from "@/contexts/LanguageContext";
import type { Theme } from "@/contexts/ThemeContext";
import { useLanguage, useProfile, useTheme } from "@/hooks";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

export const PreferenceControls = () => {
	const { i18n } = useTranslation();
	const activeLanguage = i18n.resolvedLanguage;
	const { user, isSaving, error, clearError, savePreferences } = useProfile();
	const { language, setLanguage } = useLanguage();
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		if (!error || activeLanguage !== language) {
			return;
		}

		toast.danger(error);
		clearError();
	}, [activeLanguage, language, error, clearError]);

	const handleLanguageChange = async (userLang: Language) => {
		if (isSaving) {
			return;
		}

		const previousLanguage = language;
		setLanguage(userLang);

		const saved = await savePreferences({ userLang });
		if (!saved) {
			setLanguage(previousLanguage);
		}
	};

	const handleThemeChange = async (userTheme: Theme) => {
		if (isSaving) {
			return;
		}

		const previousTheme = theme;
		setTheme(userTheme);

		const saved = await savePreferences({ userTheme });
		if (!saved) {
			setTheme(previousTheme);
		}
	};

	return (
		<div className="flex flex-col gap-3">
			<LanguageSwitcher
				isDisabled={isSaving}
				onChange={user ? (userLang) => void handleLanguageChange(userLang) : undefined}
			/>

			<ThemeSwitcher
				isDisabled={isSaving}
				onChange={user ? (userTheme) => void handleThemeChange(userTheme) : undefined}
			/>
		</div>
	);
};

export default PreferenceControls;
