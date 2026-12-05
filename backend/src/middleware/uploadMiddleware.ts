import multer, { MulterError } from "multer";
import type { Request, Response, NextFunction } from "express";

const MAX_IMAGE_SIZE = 3 * 1024 * 1024;

const upload = multer({
	limits: {
		fileSize: MAX_IMAGE_SIZE,
		files: 1,
	},
});

const uploadMiddleware = upload.single("image");

function uploadImage(req: Request, res: Response, next: NextFunction): void {
	uploadMiddleware(req, res, (err: unknown) => {
		if (err === undefined) {
			if (!req.file || req.file.size === 0) {
				res.status(400).json({
					status: "error",
					code: "IMAGE_REQUIRED",
					message: "A non-empty image file is required",
				});
				return;
			} else {
				next();
			}
		} else if (err instanceof MulterError) {
			if (err.code === "LIMIT_FILE_SIZE") {
				res.status(413).json({
					status: "error",
					code: err.code,
					message: "Image must be 3 MB or smaller",
				});
			} else {
				res.status(400).json({
					status: "error",
					code: err.code,
					message: err.message,
				});
			}
		} else {
			next(err);
		}
	});
}

export { uploadImage, MAX_IMAGE_SIZE };
