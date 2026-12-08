import express from "express";
import {
	getUserTickets,
	createUserTicket,
	getOrgAllTickets,
	cancelUserTicket,
	checkinTicket,
} from "../controllers/ticketController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const router = express.Router();

router.get("/me", authenticateUser, authorizeRoles("USER"), getUserTickets);
router.post("/me", authenticateUser, authorizeRoles("USER"), createUserTicket);
router.put("/me/:id", authenticateUser, authorizeRoles("USER"), cancelUserTicket);

router.get("/organizer", authenticateUser, authorizeRoles("ORGANIZER"), getOrgAllTickets);
router.post("/organizer/check-in", authenticateUser, authorizeRoles("ORGANIZER"), checkinTicket);

export default router;
