import { useEffect } from "react";
import { toast } from "@heroui/react";

import { useProfile } from "@/hooks";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

export const PreferenceControls = () => {
	const { user, isSaving, error, clearError, savePreferences } = useProfile();

	useEffect(() => {
		if (!error) {
			return;
		}

		toast.danger(error);
		clearError();
	}, [error, clearError]);

	return (
		<div className="flex flex-col gap-3">
			<LanguageSwitcher
				isDisabled={isSaving}
				onChange={user ? (userLang) => void savePreferences({ userLang }) : undefined}
			/>

			<ThemeSwitcher
				isDisabled={isSaving}
				onChange={user ? (userTheme) => void savePreferences({ userTheme }) : undefined}
			/>
		</div>
	);
};

export default PreferenceControls;
