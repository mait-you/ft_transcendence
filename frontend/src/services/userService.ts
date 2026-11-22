import type {
	ApiSuccessResponse,
	MeUser,
	UpdateAvatarInput,
	UpdateBannerInput,
	UpdateProfileInput,
} from "@/types";

import api from "./api";

export const fetchMyProfile = async (): Promise<MeUser> => {
	const response = await api.get<ApiSuccessResponse<MeUser>>("/api/users/me");
	return response.data.data;
};

export const updateMyProfile = async (data: UpdateProfileInput): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/me", data);
	return response.data.data;
};

export const updateMyAvatar = async (data: UpdateAvatarInput): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/avatar", data);
	return response.data.data;
};

export const updateMyBanner = async (data: UpdateBannerInput): Promise<MeUser> => {
	const response = await api.put<ApiSuccessResponse<MeUser>>("/api/users/banner", data);
	return response.data.data;
};
