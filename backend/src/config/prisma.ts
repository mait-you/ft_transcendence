import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import pool from "./db.js";

// const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export {prisma};