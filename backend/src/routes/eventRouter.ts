import express from "express";
import { authenticateUser, optionalAuthenticateUser } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";
import {
	getEvents,
	getOrganizerEvents,
	getEvent,
	createEvent,
	updateEvent,
	deleteEvent,
	submitEvent,
	publishEvent,
	unpublishEvent,
} from "../controllers/eventController.js";
import { uploadImage } from "../middleware/uploadMiddleware.js";
import { uploadCover } from "../controllers/eventController.js";

const router = express.Router();

router.get("/", getEvents);
router.get(
	"/organizer",
	authenticateUser,
	authorizeRoles("ORGANIZER", "ADMIN"),
	getOrganizerEvents,
);
router.get("/:id", optionalAuthenticateUser, getEvent);
router.post("/", authenticateUser, authorizeRoles("ORGANIZER", "ADMIN"), createEvent);
router.put("/:id", authenticateUser, authorizeRoles("ORGANIZER", "ADMIN"), updateEvent);
router.delete("/:id", authenticateUser, authorizeRoles("ORGANIZER", "ADMIN"), deleteEvent);

router.patch("/:id/submit", authenticateUser, authorizeRoles("ORGANIZER", "ADMIN"), submitEvent);
router.patch("/:id/publish", authenticateUser, authorizeRoles("ORGANIZER", "ADMIN"), publishEvent);
router.patch(
	"/:id/unpublish",
	authenticateUser,
	authorizeRoles("ORGANIZER", "ADMIN"),
	unpublishEvent,
);

router.post(
	"/upload-cover",
	authenticateUser,
	authorizeRoles("ORGANIZER", "ADMIN"),
	uploadImage,
	uploadCover,
);

export default router;
