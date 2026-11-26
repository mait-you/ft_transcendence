import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { pagination } from "prisma-extension-pagination";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({
	connectionString,
	connectionTimeoutMillis: 3000,
	query_timeout: 5000,
});
const prisma = new PrismaClient({ adapter });
const paginatedPrisma = prisma.$extends(pagination());

export { prisma, paginatedPrisma };
