import api from "./api";
import type {
	AdminDashboardData,
	AdminDashboardResponse,
	DashboardRange,
} from "@/types/adminDashboard.types";

export const fetchAdminDashboard = async (
	range: DashboardRange = "7d",
	signal?: AbortSignal,
): Promise<AdminDashboardData> => {
	const response = await api.get<AdminDashboardResponse>("/api/admin/dashboard", {
		params: { range },
		signal,
	});
	return response.data.data;
};
