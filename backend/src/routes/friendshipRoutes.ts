import express from "express";
import { getFriends } from "../controllers/friendshipController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateUser, getFriends);

export default router;
