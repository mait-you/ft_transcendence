import { createElement } from "react";

import { Alert } from "@/components/ui";
import { useLanguage, useProfile, useTheme } from "@/hooks";
import type { PreferencesInput } from "@/types";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface PreferenceControlsProps {
	className?: string;
}

export const PreferenceControls = ({
	className = "flex flex-col gap-3",
}: PreferenceControlsProps) => {
	const { setLanguage } = useLanguage();
	const { setTheme } = useTheme();
	const { user, isSaving, error, clearError, savePreferences } = useProfile();

	const handlePreferenceChange = (data: PreferencesInput, apply: () => void) => {
		if (!user) {
			apply();
			return;
		}
		void savePreferences(data);
	};

	return createElement(
		"div",
		{ className },
		error && createElement(Alert, { variant: "danger", onClose: clearError }, error),
		createElement(LanguageSwitcher, {
			isDisabled: isSaving,
			onChange: (userLang) =>
				handlePreferenceChange({ userLang }, () => setLanguage(userLang)),
		}),
		createElement(ThemeSwitcher, {
			isDisabled: isSaving,
			onChange: (userTheme) =>
				handlePreferenceChange({ userTheme }, () => setTheme(userTheme)),
		}),
	);
};

export default PreferenceControls;

export * from "./LanguageSwitcher";
export * from "./ThemeSwitcher";
