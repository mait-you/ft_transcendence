export type DependencyStatus = "up" | "down";

export type SystemStatus = "healthy" | "degraded" | "unhealthy";
export type StatusColorTypes = "success" | "warning" | "danger" | "default";

export interface DailyUptimeEntry {
	date: string;
	uptime: number | null;
	isPartial: boolean;
	hasDataGap: boolean;
}

export interface MonitoringCoverage {
	observedDays: number;
	totalDays: number;
	coveragePercent: number;
	isComplete: boolean;
	prometheusAvailable: boolean;
}

export interface HealthReport {
	status: SystemStatus;
	version: string | null;
	name: string | null;
	dependencies: {
		backend: ServiceHealth;
		frontend: ServiceHealth;
		postgresql: ServiceHealth;
	};
	timestamp: string;
}

export interface ServiceHealth {
	status: DependencyStatus;
	responseTimeMs: number | null;
	uptime30d: number | null;
	dailyHistory: DailyUptimeEntry[];
	coverage: MonitoringCoverage;
}
