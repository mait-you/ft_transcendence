import type { HealthReport } from "@/types";
import api from "./api";

export const fetchSystemStatus = async (): Promise<HealthReport> => {
	const response = await api.get<HealthReport>("/api/admin/status", {
		validateStatus: (status) => status === 200 || status === 503,
	});

	if (
		!response.data ||
		typeof response.data !== "object" ||
		!response.data.dependencies ||
		!["healthy", "degraded", "unhealthy"].includes(response.data.status)
	) {
		throw new Error("Invalid health report");
	}

	return response.data;
};
