import express from "express";
import { authenticateUser, optionalAuthenticateUser } from "../middleware/authMiddleware.js";
import { authorizeApplicationPdf } from "../middleware/authorizeApplicationPdf.js";
import { authorizeEventCover } from "../middleware/authorizeEventCover.js";
import { AVATAR_DIR, BANNER_DIR, EVENT_DIR } from "../utils/image.js";
import { APPLICATIONS_PDF_DIR } from "../utils/pdf.js";

const router = express.Router();

router.use("/avatars", express.static(AVATAR_DIR));
router.use("/banners", express.static(BANNER_DIR));

router.use(
	"/events",
	optionalAuthenticateUser,
	authorizeEventCover,
	express.static(EVENT_DIR, {
		setHeaders: (res) => {
			if (res.locals.isPrivateCover) {
				res.setHeader("Cache-Control", "private, no-store");
			}
			res.setHeader("X-Content-Type-Options", "nosniff");
		},
	}),
	(_req, res) => {
		res.status(404).json({
			status: "error",
			code: "COVER_NOT_FOUND",
			message: "Cover image not found",
		});
	},
);

router.use(
	"/organizer-applications",
	authenticateUser,
	authorizeApplicationPdf,
	express.static(APPLICATIONS_PDF_DIR, {
		setHeaders: (res) => {
			res.setHeader("Cache-Control", "private, no-store");
			res.setHeader("Content-Disposition", 'inline; filename="application.pdf"');
			res.setHeader("X-Content-Type-Options", "nosniff");
		},
	}),
	(_req, res) => {
		res.status(404).json({
			status: "error",
			code: "DOCUMENT_NOT_FOUND",
			message: "Document not found",
		});
	},
);

export default router;
