import { useEffect } from "react";
import { toast } from "@heroui/react";

import type { Language } from "@/contexts/LanguageContext";
import type { Theme } from "@/contexts/ThemeContext";
import { useLanguage, useProfile, useTheme } from "@/hooks";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface PreferenceControlsProps {
	onSelect?: () => void;
}

export const PreferenceControls = ({ onSelect }: PreferenceControlsProps) => {
	const { user, isSaving, error, clearError, savePreferences } = useProfile();
	const { language, setLanguage } = useLanguage();
	const { theme, setTheme } = useTheme();

	useEffect(() => {
		if (!error) {
			return;
		}
		toast.danger(error);
		clearError();
	}, [error, clearError]);

	const handleLanguageChange = async (userLang: Language) => {
		if (isSaving) {
			return;
		}

		if (!user) {
			setLanguage(userLang);
			onSelect?.();
			return;
		}

		const previousLanguage = language;
		setLanguage(userLang);

		const saved = await savePreferences({ userLang });
		if (!saved) {
			setLanguage(previousLanguage);
			return;
		}

		onSelect?.();
	};

	const handleThemeChange = async (userTheme: Theme) => {
		if (isSaving) {
			return;
		}

		if (!user) {
			setTheme(userTheme);
			onSelect?.();
			return;
		}

		const previousTheme = theme;
		setTheme(userTheme);

		const saved = await savePreferences({ userTheme });
		if (!saved) {
			setTheme(previousTheme);
			return;
		}

		onSelect?.();
	};

	return (
		<div className="flex flex-col gap-3">
			<LanguageSwitcher
				isDisabled={isSaving}
				onChange={(userLang) => void handleLanguageChange(userLang)}
			/>

			<ThemeSwitcher
				isDisabled={isSaving}
				onChange={(userTheme) => void handleThemeChange(userTheme)}
			/>
		</div>
	);
};

export default PreferenceControls;
