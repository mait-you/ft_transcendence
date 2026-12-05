import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useAuth } from "@/hooks/auth/useAuth";
import {
	removeMyAvatar,
	removeMyBanner,
	updateMyAvatar,
	updateMyBanner,
	updateMyPreferences,
	updateMyProfile,
} from "@/services/userService";
import type { PreferencesInput, UpdatedUserFields } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";
import type { ProfileInput } from "@/validations/userValidation";

export const useProfile = () => {
	const { user, updateUser } = useAuth();
	const { t } = useTranslation();
	const [isSaving, setIsSaving] = useState(false);
	const [failure, setFailure] = useState<{ cause: unknown } | null>(null);

	const clearError = () => setFailure(null);

	const runUpdate = async (request: () => Promise<UpdatedUserFields>) => {
		setIsSaving(true);
		clearError();

		try {
			const updatedUser = await request();
			updateUser(updatedUser);
			return true;
		} catch (err) {
			setFailure({ cause: err });
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	return {
		user,
		isSaving,
		error: failure ? getApiErrorMessage(failure.cause, t("Profile.errorMessage")) : null,
		clearError,
		saveProfile: (data: ProfileInput) => runUpdate(() => updateMyProfile(data)),
		savePreferences: (data: PreferencesInput) => runUpdate(() => updateMyPreferences(data)),
		saveAvatar: (file: File) => runUpdate(() => updateMyAvatar(file)),
		removeAvatar: () => runUpdate(() => removeMyAvatar()),
		saveBanner: (file: File) => runUpdate(() => updateMyBanner(file)),
		removeBanner: () => runUpdate(() => removeMyBanner()),
	};
};

export default useProfile;
