import express from "express";
import {
	getUsers,
	getUser,
	getMe,
	putMe,
	putPreferences,
	putAvatar,
} from "../controllers/userController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/me", authenticateUser, getMe);
router.put("/me", authenticateUser, putMe);
router.put("/avatar", authenticateUser, putAvatar);
router.put("/preferences", authenticateUser, putPreferences);
router.get("/:id", getUser);

export default router;
