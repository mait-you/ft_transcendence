import express from "express";
import { createCheckout } from "../controllers/checkoutController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const router = express.Router();

router.post("/", authenticateUser, authorizeRoles("USER"), createCheckout);

export default router;
