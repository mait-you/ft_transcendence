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

type ErrorSection = "header" | "about";

export const useProfile = () => {
	const { user, updateUser } = useAuth();
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<{ section: ErrorSection; message: string } | null>(null);

	const clearError = () => setError(null);

	const runUpdate = async (section: ErrorSection, request: () => Promise<MeUser>) => {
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
			setError({ section, message: message ?? i18n.t("Profile.errorMessage") });
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	const headerError = error?.section === "header" ? error.message : null;
	const aboutError = error?.section === "about" ? error.message : null;

	const saveProfile = (data: ProfileInput) => runUpdate("about", () => updateMyProfile(data));
	const saveAvatar = (file: File) => runUpdate("header", () => updateMyAvatar(file));
	const removeAvatar = () => runUpdate("header", () => removeMyAvatar());
	const saveBanner = (file: File) => runUpdate("header", () => updateMyBanner(file));
	const removeBanner = () => runUpdate("header", () => removeMyBanner());

	return {
		user,
		isSaving,
		headerError,
		aboutError,
		clearError,
		saveProfile,
		saveAvatar,
		removeAvatar,
		saveBanner,
		removeBanner,
	};
};

export default useProfile;
