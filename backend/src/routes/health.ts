import express, { Request, Response } from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
	try {
		await pool.query("SELECT 1");
		res.status(200).json({
			status: "success",
			message: "Database connection is healthy",
			timestamp: new Date().toISOString()
		});
	}
	catch (err: any) {
		console.error("database error:", err.message);
		res.status(503).json({
			status: "error",
			message: "Database connection failed"
		})
	}
})

export default router;