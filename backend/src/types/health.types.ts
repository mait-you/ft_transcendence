export type DependencyStatus = "up" | "down";

export type SystemStatus = "healthy" | "degraded" | "unhealthy";

export interface HealthReport {
	status: SystemStatus;
	dependencies: {
		backend: ServiceHealth;
		frontend: ServiceHealth;
		postgresql: ServiceHealth;
		redis: ServiceHealth;
	};
	timestamp: string;
}

export interface ServiceHealth {
	status: DependencyStatus;
	responseTimeMs: number | null;
	uptime: number | null;
}
