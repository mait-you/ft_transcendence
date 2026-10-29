import express from "express";
import {
	getFriends,
	getFriendRequests,
	postFriendRequest,
} from "../controllers/friendshipController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateUser, getFriends);
router.get("/requests", authenticateUser, getFriendRequests);
router.post("/request", authenticateUser, postFriendRequest);

export default router;
