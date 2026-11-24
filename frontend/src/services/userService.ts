import type { ApiSuccessResponse, MeUser, PreferencesInput, PublicUser } from "@/types";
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

export const updateMyProfile = async (data: ProfileInput): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/me", data);
	return response.data.data;
};

export const updateMyPreferences = async (data: PreferencesInput): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/preferences", data);
	return response.data.data;
};

export const updateMyAvatar = async (file: File): Promise<MeUser> => {
	const formData = new FormData();
	formData.append("image", file);
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/avatar", formData);
	return response.data.data;
};

export const removeMyAvatar = async (): Promise<MeUser> => {
	const response = await api.delete<ApiSuccessResponse<MeUser>>("/api/users/avatar");
	return response.data.data;
};

export const updateMyBanner = async (file: File): Promise<MeUser> => {
	const formData = new FormData();
	formData.append("image", file);
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/banner", formData);
	return response.data.data;
};

export const removeMyBanner = async (): Promise<MeUser> => {
	const response = await api.delete<ApiSuccessResponse<MeUser>>("/api/users/banner");
	return response.data.data;
};
