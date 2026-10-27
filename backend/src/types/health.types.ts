export type DependencyStatus = "up" | "down";

export type SystemStatus = "healthy" | "degraded" | "unhealthy";

export interface HealthReport {
	status: SystemStatus;
	dependencies: {
		postgresql: {
			status: DependencyStatus;
		};
		redis: {
			status: DependencyStatus;
		};
	};
	timestamp: string;
}
