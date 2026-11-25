import type {
	ApiSuccessResponse,
	MeUser,
	PreferencesInput,
	PublicUser,
	UpdatedAvatar,
	UpdatedBanner,
	UpdatedPreferences,
	UpdatedProfile,
} from "@/types";
import type { ProfileInput } from "@/validations/userValidation";

import api from "./api";

export const fetchUsers = async (): Promise<PublicUser[]> => {
	const response = await api.get<ApiSuccessResponse<PublicUser[]>>("/api/users");
	return response.data.data;
};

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

export const updateMyAvatar = async (file: File): Promise<UpdatedAvatar> => {
	const formData = new FormData();
	formData.append("image", file);
	const response = await api.put<ApiSuccessResponse<UpdatedAvatar>>(
		"/api/users/avatar",
		formData,
	);
	return response.data.data;
};

export const removeMyAvatar = async (): Promise<UpdatedAvatar> => {
	const response = await api.delete<ApiSuccessResponse<UpdatedAvatar>>("/api/users/avatar");
	return response.data.data;
};

export const updateMyBanner = async (file: File): Promise<UpdatedBanner> => {
	const formData = new FormData();
	formData.append("image", file);
	const response = await api.put<ApiSuccessResponse<UpdatedBanner>>(
		"/api/users/banner",
		formData,
	);
	return response.data.data;
};

export const removeMyBanner = async (): Promise<UpdatedBanner> => {
	const response = await api.delete<ApiSuccessResponse<UpdatedBanner>>("/api/users/banner");
	return response.data.data;
};
