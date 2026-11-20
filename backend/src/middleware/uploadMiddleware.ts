import multer, { MulterError } from "multer";
import type { Request, Response, NextFunction } from "express";

const MAX_IMAGE_SIZE = 3 * 1024 * 1024;

const upload = multer({
	storage: multer.memoryStorage(),
	limits: {
		fileSize: MAX_IMAGE_SIZE,
		files: 1,
	},
});

const singleImageUpload = upload.single("image");

function uploadImage(req: Request, res: Response, next: NextFunction): void {
	singleImageUpload(req, res, (err: unknown) => {
		if (!err) {
			next();
			return;
		}

		if (err instanceof MulterError) {
			if (err.code === "LIMIT_FILE_SIZE") {
				res.status(413).json({
					status: "error",
					message: "Image must be 3 MB or smaller",
				});
				return;
			}

			res.status(400).json({
				status: "error",
				message: err.message,
			});
			return;
		}

		if (err instanceof Error) {
			res.status(400).json({
				status: "error",
				message: err.message,
			});
			return;
		}

		res.status(500).json({
			status: "error",
			message: "internal server error",
		});
	});
}

export { uploadImage, MAX_IMAGE_SIZE };
