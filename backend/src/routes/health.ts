import express from "express";
import type { Request, Response } from "express";
import { getSysHealth } from "../services/healthService.js";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
	const result = await getSysHealth();
	if (result.status === "healthy" || result.status === "degraded") res.status(200).json(result);
	else res.status(503).json(result);
});

export default router;
