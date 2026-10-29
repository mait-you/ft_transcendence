import express from "express";
import { getFriends, getFriendRequests } from "../controllers/friendshipController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateUser, getFriends);
router.get("/requests", authenticateUser, getFriendRequests);

export default router;
