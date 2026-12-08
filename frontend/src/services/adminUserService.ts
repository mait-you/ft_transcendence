import api from "./api";
import type { AdminUserDetail, AdminUserView, UserRole } from "@/types";

export interface AdminUsersQuery {
	page?: number;
	limit?: number;
	role?: UserRole;
	status?: "active" | "inactive";
	search?: string;
}

export interface AdminUsersResponse {
	status: "success";
	data: {
		users: AdminUserView[];
		pagination: {
			currentPage: number;
			limit: number;
			totalUsers: number;
			totalPages: number;
		};
	};
}

export const fetchAdminUsers = async (
	params: AdminUsersQuery = {},
	signal?: AbortSignal,
): Promise<{ users: AdminUserView[]; totalPages: number; totalUsers: number }> => {
	const response = await api.get<AdminUsersResponse>("/api/admin/users", { params, signal });
	return {
		users: response.data.data.users,
		totalPages: response.data.data.pagination.totalPages,
		totalUsers: response.data.data.pagination.totalUsers,
	};
};

export const updateAdminUserStatus = async (
	userId: string,
	isActive: boolean,
): Promise<AdminUserView> => {
	const response = await api.patch<{ status: "success"; data: AdminUserView }>(
		`/api/admin/users/${userId}/status`,
		{ isActive },
	);
	return response.data.data;
};

export const updateAdminUserRole = async (
	userId: string,
	role: UserRole,
): Promise<AdminUserView> => {
	const response = await api.patch<{ status: "success"; data: AdminUserView }>(
		`/api/admin/users/${userId}/role`,
		{ role },
	);
	return response.data.data;
};

export const fetchAdminUserById = async (userId: string): Promise<AdminUserDetail> => {
	const response = await api.get<{ status: "success"; data: AdminUserDetail }>(
		`/api/admin/users/${userId}`,
	);
	return response.data.data;
};

export const deleteAdminUser = async (userId: string): Promise<void> => {
	await api.delete(`/api/admin/users/${userId}`);
};
