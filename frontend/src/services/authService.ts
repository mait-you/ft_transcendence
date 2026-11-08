import api from "./api";
import type { MeUser, NewUser, ApiSuccessResponse } from "@/types";

export interface LoginCredentials {
	email: string;
	password: string;
	rememberMe?: boolean;
}

export interface RegisterCredentials {
	displayName: string;
	email: string;
	password: string;
}

type registerResponse = ApiSuccessResponse<NewUser>;

export interface AuthResponse {
	accessToken: string;
}

export const loginUser = async (credentials: LoginCredentials): Promise<AuthResponse> => {
	const response = await api.post<AuthResponse>("/api/auth/login", credentials);
	return response.data;
};

export const registerUser = async (credentials: RegisterCredentials): Promise<registerResponse> => {
	const response = await api.post<registerResponse>("/api/auth/register", credentials);
	return response.data;
};

export const refreshSession = async (): Promise<AuthResponse> => {
	const response = await api.post<AuthResponse>("/api/auth/refresh", {});
	return response.data;
};

export const getMe = async (accessToken: string): Promise<MeUser> => {
	const response = await api.get<ApiSuccessResponse<MeUser>>("/api/users/me", {
		headers: { Authorization: `Bearer ${accessToken}` },
	});
	return response.data.data;
};

export const logoutUser = async (): Promise<void> => {
	await api.post("/api/auth/logout");
};
