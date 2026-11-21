import { isAxiosError } from "axios";
import { useState } from "react";

import { useAuth } from "@/hooks/auth/useAuth";
import i18n from "@/i18n";
import {
	removeAvatar as removeMyAvatar,
	removeMyBanner,
	updateMyAvatar,
	updateMyBanner,
	updateMyProfile,
} from "@/services/userService";
import type { ApiErrorResponse, MeUser } from "@/types";
import type { ProfileInput } from "@/validations/userValidation";

export const useProfile = () => {
	const { user, updateUser } = useAuth();
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const clearError = () => setError(null);

	const runUpdate = async (request: () => Promise<MeUser>) => {
		setIsSaving(true);
		clearError();

		try {
			const updatedUser = await request();
			updateUser(updatedUser);
			return true;
		} catch (err) {
			const apiMessage = isAxiosError<ApiErrorResponse>(err)
				? err.response?.data?.message
				: undefined;

			const message = Array.isArray(apiMessage) ? apiMessage[0] : apiMessage;
			setError(message ?? i18n.t("Profile.errorMessage"));
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	const saveProfile = (data: ProfileInput) => runUpdate(() => updateMyProfile(data));
	const saveAvatar = (file: File) => runUpdate(() => updateMyAvatar(file));
	const removeAvatar = () => runUpdate(() => removeMyAvatar());
	const saveBanner = (file: File) => runUpdate(() => updateMyBanner(file));
	const removeBanner = () => runUpdate(() => removeMyBanner());

	return {
		user,
		isSaving,
		error,
		clearError,
		saveProfile,
		saveAvatar,
		removeAvatar,
		saveBanner,
		removeBanner,
	};
};

export default useProfile;
