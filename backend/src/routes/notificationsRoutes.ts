import { Router } from "express";
import { authorizeRoles } from "../middleware/authorizeRoles.js";
import { authenticateUser } from "../middleware/authMiddleware.js";
import {
	getNotifications,
	readNotifications,
	readNotificationById,
} from "../controllers/notificationsController.js";

const router = Router();
const guards = [authenticateUser, authorizeRoles("ADMIN", "ORGANIZER", "USER")];

router.get("/", ...guards, getNotifications);
router.patch("/", ...guards, readNotifications);
router.patch("/:id", ...guards, readNotificationById);

export default router;
