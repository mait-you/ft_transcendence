import pg from "pg";
const { Pool } = pg;

const pool = new Pool({
	host: process.env.POSTGRES_HOST || "localhost",
	port: Number(process.env.POSTGRES_PORT) || 5432,
	user: process.env.POSTGRES_USER,
	password: process.env.POSTGRES_PASS,
	database: process.env.POSTGRES_DB,
});

export default pool;
