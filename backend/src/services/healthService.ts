import { prisma } from "../config/prisma.js";
import { redisClient } from "../config/redis.js";

type DependencyStatus = "up" | "down";

type SystemStatus = "healthy" | "degraded" | "unhealthy";

interface HealthReport {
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

async function checkPostgres(): Promise<DependencyStatus> {
	try {
		await prisma.$queryRaw`SELECT true`;
		return "up";
	} catch (error) {
		console.error("postgres check failed", error);
		return "down";
	}
}

async function checkRedis(): Promise<DependencyStatus> {
	try {
		if (!redisClient.isReady) return "down";
		await redisClient.withCommandOptions({ timeout: 2000 }).ping();
		return "up";
	} catch (error) {
		console.error("redis check failed", error);
		return "down";
	}
}

async function getSysHealth(): Promise<HealthReport> {
	const [postgreStatus, redisStatus] = await Promise.all([checkPostgres(), checkRedis()]);

	let overallStatus: SystemStatus;
	if (postgreStatus === "down") overallStatus = "unhealthy";
	else if (postgreStatus === "up" && redisStatus === "down") overallStatus = "degraded";
	else overallStatus = "healthy";

	return {
		status: overallStatus,
		dependencies: {
			postgresql: {
				status: postgreStatus,
			},
			redis: {
				status: redisStatus,
			},
		},
		timestamp: new Date().toISOString(),
	};
}

export { getSysHealth };
