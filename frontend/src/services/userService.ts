import type {
	ApiSuccessResponse,
	MeUser,
	PreferencesInput,
	UpdatedAvatar,
	UpdatedPreferences,
	UpdatedProfile,
} from "@/types";
import type { ProfileInput } from "@/validations/userValidation";
import { createUploadProgressHandler, type UploadProgressCallback } from "@/utils/uploadProgress";

import api from "./api";

export const fetchMyProfile = async (): Promise<MeUser> => {
	const response = await api.get<ApiSuccessResponse<MeUser>>("/api/users/me");
	return response.data.data;
};

export const updateMyProfile = async (data: ProfileInput): Promise<UpdatedProfile> => {
	const response = await api.put<ApiSuccessResponse<UpdatedProfile>>("/api/users/me", data);
	return response.data.data;
};

export const updateMyPreferences = async (data: PreferencesInput): Promise<UpdatedPreferences> => {
	const response = await api.put<ApiSuccessResponse<UpdatedPreferences>>(
		"/api/users/preferences",
		data,
	);
	return response.data.data;
};

export const updateMyAvatar = async (
	file: File,
	onProgress?: UploadProgressCallback,
): Promise<UpdatedAvatar> => {
	const formData = new FormData();
	formData.append("image", file);
	const response = await api.put<ApiSuccessResponse<UpdatedAvatar>>(
		"/api/users/avatar",
		formData,
		{
			onUploadProgress: createUploadProgressHandler(onProgress),
		},
	);
	return response.data.data;
};

export const removeMyAvatar = async (): Promise<UpdatedAvatar> => {
	const response = await api.delete<ApiSuccessResponse<UpdatedAvatar>>("/api/users/avatar");
	return response.data.data;
};
