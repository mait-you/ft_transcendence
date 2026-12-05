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

async function checkFrontend(): Promise<ServiceHealth> {
	const start = performance.now();
	const emptyMonitoring = createEmptyMonitoring();

	try {
		const response = await fetch("http://frontend:5173/", {
			signal: AbortSignal.timeout(3000),
		});
		const resTimeMs = performance.now() - start;
		return {
			status: response.ok ? "up" : "down",
			responseTimeMs: Math.floor(resTimeMs * 100) / 100,
			...emptyMonitoring,
		};
	} catch (error) {
		console.error("frontend check failed", error);
		return {
			status: "down",
			responseTimeMs: null,
			...emptyMonitoring,
		};
	}
}

function checkBackend(): ServiceHealth {
	return {
		status: "up",
		responseTimeMs: null,
		...createEmptyMonitoring(),
	};
}

async function getDockerHealth() {
	const postgresql = await checkPostgres();

	const status = postgresql.status === "down" ? "unhealthy" : "healthy";

	return { status };
}

export { getDockerHealth, checkBackend, checkFrontend, checkPostgres, appVersion, appName };
