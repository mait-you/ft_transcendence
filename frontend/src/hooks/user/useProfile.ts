import { isAxiosError } from "axios";
import { useState } from "react";

import { useAuth } from "@/hooks/auth/useAuth";
import i18n from "@/i18n";
import { updateMyProfile } from "@/services/userService";
import type { ApiErrorResponse, UpdateProfileInput } from "@/types";

export const useProfile = () => {
	const { user, updateUser } = useAuth();
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const clearError = () => setError(null);

	const saveProfile = async (data: UpdateProfileInput) => {
		setIsSaving(true);
		clearError();

		try {
			const updatedUser = await updateMyProfile(data);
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

	return { user, isSaving, error, saveProfile, clearError };
};

export default useProfile;
