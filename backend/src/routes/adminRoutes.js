import express from "express";
import {authenticateUser} from "../middleware/authMiddleware.js"
import {authorizeRoles} from "../middleware/authorizeRoles.js"
import {adminGetUsers, adminGetUser, changeUserRole, changeUserStatus, adminGetEvents, adminGetEvent} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", authenticateUser, authorizeRoles("ADMIN"), adminGetUsers);
router.get("/users/:id", authenticateUser, authorizeRoles("ADMIN"), adminGetUser);
router.patch("/users/:id/role", authenticateUser, authorizeRoles("ADMIN"), changeUserRole);
router.patch("/users/:id/status", authenticateUser, authorizeRoles("ADMIN"), changeUserStatus);

router.get("/events", authenticateUser, authorizeRoles("ADMIN"), adminGetEvents);
router.get("/events/:id", authenticateUser, authorizeRoles("ADMIN"), adminGetEvent);

export default router;