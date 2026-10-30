import express from "express";
import {
	getFriends,
	getFriendRequests,
	CancelFriendRequest,
	postFriendRequest,
	patchAcceptFriendRequest,
	patchRejectFriendRequest,
	deleteFriendship,
} from "../controllers/friendshipController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateUser, getFriends);
router.get("/requests", authenticateUser, getFriendRequests);
router.delete("/requests/:id", authenticateUser, CancelFriendRequest);
router.post("/request", authenticateUser, postFriendRequest);
router.patch("/accept", authenticateUser, patchAcceptFriendRequest);
router.patch("/reject", authenticateUser, patchRejectFriendRequest);
router.delete("/:id", authenticateUser, deleteFriendship);

export default router;
