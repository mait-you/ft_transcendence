import { Alert } from "@/components/ui";
import { useProfile } from "@/hooks";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

export const PreferenceControls = () => {
	const { user, isSaving, error, clearError, savePreferences } = useProfile();

	return (
		<div className="flex flex-col gap-3">
			{error && (
				<Alert variant="danger" onClose={clearError}>
					{error}
				</Alert>
			)}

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
