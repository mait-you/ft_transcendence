import type {
	ApiSuccessResponse,
	MeUser,
	UpdateAvatarPayload,
	UpdateBannerPayload,
	UpdateProfilePayload,
} from "@/types";

import api from "./api";

export const fetchMyProfile = async (): Promise<MeUser> => {
	const response = await api.get<ApiSuccessResponse<MeUser>>("/api/users/me");
	return response.data.data;
};

export const updateMyProfile = async (payload: UpdateProfilePayload): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/me", payload);
	return response.data.data;
};

export const updateMyAvatar = async (payload: UpdateAvatarPayload): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/avatar", payload);
	return response.data.data;
};

export const updateMyBanner = async (payload: UpdateBannerPayload): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/banner", payload);
	return response.data.data;
};
