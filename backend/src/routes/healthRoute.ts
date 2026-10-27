import express from "express";
import type { Request, Response } from "express";
import { getDockerHealth } from "../controllers/healthController.js";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
	const result = await getDockerHealth();

	res.status(result.status === "unhealthy" ? 503 : 200).json(result);
});

export default router;
