import { redisClient } from "../config/redis.js";
import { checkPostgres } from "../services/healthService.js";
import type { HealthReport, ServiceHealth, SystemStatus } from "../types/health.types.js";
import type { Request, Response } from "express";

async function checkRedis(): Promise<ServiceHealth> {
	if (!redisClient.isReady)
		return {
			status: "down",
			responseTimeMs: null,
			uptime: null,
		};

	const start = performance.now();

	try {
		await redisClient.withCommandOptions({ timeout: 2000 }).ping();
		const response = performance.now() - start;

		return {
			status: "up",
			responseTimeMs: Math.round(response * 100) / 100,
			uptime: null,
		};
	} catch (error) {
		console.error("redis check failed", error);
		return {
			status: "down",
			responseTimeMs: null,
			uptime: null,
		};
	}
}

export const getHealth = async (req: Request, res: Response): Promise<void> => {
	const result = await getDockerHealth();
	res.status(result.status === "unhealthy" ? 503 : 200).json(result);
};

async function checkFrontend(): Promise<ServiceHealth> {
	const start = performance.now();

	try {
		const response = await fetch("http://frontend:5173/", {
			signal: AbortSignal.timeout(3000),
		});
		const resTimeMs = performance.now() - start;
		return {
			status: response.ok ? "up" : "down",
			responseTimeMs: Math.floor(resTimeMs * 100) / 100,
			uptime: null,
		};
	} catch (error) {
		console.error("frontend check failed", error);
		return {
			status: "down",
			responseTimeMs: null,
			uptime: null,
		};
	}
}

function checkBackend(): ServiceHealth {
	return {
		status: "up",
		responseTimeMs: null,
		uptime: Math.floor(process.uptime()),
	};
}

async function getDockerHealth() {
	const [postgresql, redis] = await Promise.all([checkPostgres(), checkRedis()]);

	const status =
		postgresql.status === "down"
			? "unhealthy"
			: redis.status === "down"
				? "degraded"
				: "healthy";

	return { status };
}

async function getSysHealth(): Promise<HealthReport> {
	const [frontendStatus, postgreStatus, redisStatus] = await Promise.all([
		checkFrontend(),
		checkPostgres(),
		checkRedis(),
	]);

	const backendStatus = checkBackend();

	let overallStatus: SystemStatus;
	if (postgreStatus.status === "down") overallStatus = "unhealthy";
	else if (frontendStatus.status === "down" || redisStatus.status === "down")
		overallStatus = "degraded";
	else overallStatus = "healthy";

	return {
		status: overallStatus,
		dependencies: {
			backend: backendStatus,
			frontend: frontendStatus,
			postgresql: postgreStatus,
			redis: redisStatus,
		},
		timestamp: new Date().toISOString(),
	};
}

export { getSysHealth, getDockerHealth };
