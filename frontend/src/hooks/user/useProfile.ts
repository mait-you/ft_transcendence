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
	const [uploadProgress, setUploadProgress] = useState<number | null>(null);
	const [failure, setFailure] = useState<{ cause: unknown } | { message: string } | null>(null);

	const clearError = () => setFailure(null);
	const setError = (message: string | null) => setFailure(message === null ? null : { message });

	const runUpdate = async (request: () => Promise<UpdatedUserFields>, trackProgress = false) => {
		setIsSaving(true);
		clearError();
		if (trackProgress) {
			setUploadProgress(0);
		}

		try {
			const updatedUser = await request();
			updateUser(updatedUser);
			return true;
		} catch (err) {
			setFailure({ cause: err });
			return false;
		} finally {
			setIsSaving(false);
			if (trackProgress) {
				setUploadProgress(null);
			}
		}
	};

	const error =
		failure &&
		("message" in failure
			? failure.message
			: getApiErrorMessage(failure.cause, t("Profile.errorMessage")));

	return {
		user,
		isSaving,
		uploadProgress,
		error,
		setError,
		clearError,
		saveProfile: (data: ProfileInput) => runUpdate(() => updateMyProfile(data)),
		savePreferences: (data: PreferencesInput) => runUpdate(() => updateMyPreferences(data)),
		saveAvatar: (file: File) => runUpdate(() => updateMyAvatar(file, setUploadProgress), true),
		removeAvatar: () => runUpdate(() => removeMyAvatar()),
		saveBanner: (file: File) => runUpdate(() => updateMyBanner(file, setUploadProgress), true),
		removeBanner: () => runUpdate(() => removeMyBanner()),
	};
};

export default useProfile;
