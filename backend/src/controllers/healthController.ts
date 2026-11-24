import { redisClient } from "../config/redis.js";
import { checkPostgres } from "../services/healthService.js";
import type { ServiceHealth } from "../types/health.types.js";
import type { Request, Response } from "express";
import packageJson from "../../package.json" with { type: "json" };

const appVersion: string = packageJson.version;
const appName: string = packageJson.name;

function timeoutAfter(ms: number): Promise<never> {
	return new Promise((_, reject) => {
		setTimeout(() => reject(Error("Redis Timeout")), ms);
	});
}

async function checkRedis(): Promise<ServiceHealth> {
	if (!redisClient.isReady) {
		return { status: "down", responseTimeMs: null, uptime30d: null };
	}

	const start = performance.now();

	try {
		await Promise.race([redisClient.ping(), timeoutAfter(2000)]);

		return {
			status: "up",
			responseTimeMs: Math.round((performance.now() - start) * 100) / 100,
			uptime30d: null,
		};
	} catch (error) {
		console.error("Redis check failed", error);
		return { status: "down", responseTimeMs: null, uptime30d: null };
	}
}

export const getHealth = async (_: Request, res: Response): Promise<void> => {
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
			uptime30d: null,
		};
	} catch (error) {
		console.error("frontend check failed", error);
		return {
			status: "down",
			responseTimeMs: null,
			uptime30d: null,
		};
	}
}

function checkBackend(): ServiceHealth {
	return {
		status: "up",
		responseTimeMs: null,
		uptime30d: null,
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

export {
	getDockerHealth,
	checkBackend,
	checkFrontend,
	checkPostgres,
	checkRedis,
	appVersion,
	appName,
};
