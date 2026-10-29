import { prisma } from "../config/prisma.js";
import type { ServiceHealth } from "../types/health.types.js";

export async function checkPostgres(): Promise<ServiceHealth> {
	const start = performance.now();

	try {
		await prisma.$queryRaw`SELECT true`;
		const response = performance.now() - start;

		return {
			status: "up",
			responseTimeMs: Math.round(response * 100) / 100,
			uptime30d: null,
		};
	} catch (error) {
		console.error("postgres check failed", error);

		return {
			status: "down",
			responseTimeMs: null,
			uptime30d: null,
		};
	}
}
