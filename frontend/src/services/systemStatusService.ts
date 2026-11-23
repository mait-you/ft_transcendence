import type { HealthReport } from "@/types";
import api from "./api";

export const fetchSystemStatus = async (): Promise<HealthReport> => {
	const start = performance.now();
	const response = await api.get<HealthReport>("/api/admin/status", {
		validateStatus: (status) => status === 200 || status === 503,
	});

	const responseTimeMs = Math.round((performance.now() - start) * 100) / 100;

	if (
		!response.data ||
		typeof response.data !== "object" ||
		!response.data.dependencies ||
		!["healthy", "degraded", "unhealthy"].includes(response.data.status)
	) {
		throw new Error("Invalid health report");
	}

	return {
		...response.data,
		dependencies: {
			...response.data.dependencies,
			backend: {
				...response.data.dependencies.backend,
				responseTimeMs,
			},
		},
	};
};
