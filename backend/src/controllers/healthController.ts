import { checkPostgres } from "../services/healthService.js";
import { createEmptyMonitoring } from "../services/monitoringService.js";
import type { ServiceHealth } from "../types/health.types.js";
import type { Request, Response } from "express";
import packageJson from "../../package.json" with { type: "json" };

const appVersion: string = packageJson.version;
const appName: string = packageJson.name;

export const getHealth = async (_: Request, res: Response): Promise<void> => {
	const result = await getDockerHealth();
	res.status(result.status === "unhealthy" ? 503 : 200).json(result);
};

async function probeHttpService(
	url: string,
	fallbackStatus: ServiceHealth["status"],
	label: string,
): Promise<ServiceHealth> {
	const start = performance.now();
	const emptyMonitoring = createEmptyMonitoring();

	try {
		const response = await fetch(url, {
			signal: AbortSignal.timeout(3000),
		});
		void response.body?.cancel();
		const resTimeMs = Math.round((performance.now() - start) * 100) / 100;
		return {
			status: response.ok ? "up" : fallbackStatus,
			responseTimeMs: response.ok ? resTimeMs : null,
			...emptyMonitoring,
		};
	} catch (error) {
		if (fallbackStatus === "down") {
			console.error(`${label} check failed`, error);
		}
		return {
			status: fallbackStatus,
			responseTimeMs: null,
			...emptyMonitoring,
		};
	}
}

async function checkFrontend(): Promise<ServiceHealth> {
	return probeHttpService("http://frontend:5173/", "down", "frontend");
}

async function checkBackend(): Promise<ServiceHealth> {
	const port = process.env.PORT || "3000";
	return probeHttpService(`http://127.0.0.1:${port}/`, "up", "backend");
}

async function getDockerHealth() {
	const postgresql = await checkPostgres();

	const status = postgresql.status === "down" ? "unhealthy" : "healthy";

	return { status };
}

export { getDockerHealth, checkBackend, checkFrontend, checkPostgres, appVersion, appName };
