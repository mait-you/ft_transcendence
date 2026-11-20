import express from "express";
import {
	getUsers,
	getUser,
	getMe,
	putMe,
	putPreferences,
	putAvatar,
	putBanner,
} from "../controllers/userController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { uploadImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/me", authenticateUser, getMe);
router.put("/me", authenticateUser, putMe);
router.put("/avatar", authenticateUser, uploadImage, putAvatar);
router.put("/banner", authenticateUser, uploadImage, putBanner);
router.put("/preferences", authenticateUser, putPreferences);
router.get("/:id", getUser);

export default router;
