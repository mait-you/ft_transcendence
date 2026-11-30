import express from "express";
import {
	getFriends,
	getFriendRequests,
	getOutgoingFriendRequests,
	CancelFriendRequest,
	postFriendRequest,
	patchAcceptFriendRequest,
	patchRejectFriendRequest,
	deleteFriendship,
} from "../controllers/friendshipController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateUser, getFriends);
router.get("/requests/incoming", authenticateUser, getFriendRequests);
router.get("/requests/outgoing", authenticateUser, getOutgoingFriendRequests);
router.delete("/requests/:id", authenticateUser, CancelFriendRequest);
router.post("/request", authenticateUser, postFriendRequest);
router.patch("/requests/:id/accept", authenticateUser, patchAcceptFriendRequest);
router.patch("/requests/:id/reject", authenticateUser, patchRejectFriendRequest);
router.delete("/:id", authenticateUser, deleteFriendship);

export default router;
