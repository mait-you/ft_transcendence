import multer, { MulterError } from "multer";
import type { Request, Response, NextFunction } from "express";

const MAX_IMAGE_SIZE = 3 * 1024 * 1024;
const MAX_PDF_SIZE = 5 * 1024 * 1024;

type SingleFileUploadOptions = {
	fieldName: string;
	maxSize: number;
	emptyMessage: string;
	emptyCode: string;
	tooLargeMessage: string;
	tooLargeCode: string;
	invalidCode: string;
};

function createSingleFileUpload({
	fieldName,
	maxSize,
	emptyMessage,
	emptyCode,
	tooLargeMessage,
	tooLargeCode,
	invalidCode,
}: SingleFileUploadOptions) {
	const uploadMiddleware = multer({
		limits: {
			fileSize: maxSize,
			files: 1,
		},
	}).single(fieldName);

	return (req: Request, res: Response, next: NextFunction): void => {
		uploadMiddleware(req, res, (err: unknown) => {
			if (err === undefined) {
				if (!req.file || req.file.size === 0) {
					res.status(400).json({
						status: "error",
						code: emptyCode,
						message: emptyMessage,
					});
					return;
				}
				next();
			} else if (err instanceof MulterError) {
				if (err.code === "LIMIT_FILE_SIZE") {
					res.status(413).json({
						status: "error",
						code: tooLargeCode,
						message: tooLargeMessage,
					});
				} else if (err.code === "LIMIT_UNEXPECTED_FILE") {
					res.status(400).json({
						status: "error",
						code: "INVALID_FIELD_NAME",
						message: err.message,
					});
				} else {
					res.status(400).json({
						status: "error",
						code: invalidCode,
						message: err.message,
					});
				}
			} else {
				next(err);
			}
		});
	};
}

const uploadImage = createSingleFileUpload({
	fieldName: "image",
	maxSize: MAX_IMAGE_SIZE,
	emptyMessage: "A non-empty image file is required",
	emptyCode: "IMAGE_REQUIRED",
	tooLargeMessage: "Image must be 3 MB or smaller",
	tooLargeCode: "IMAGE_TOO_LARGE",
	invalidCode: "INVALID_MULTIPART",
});

const uploadPdf = createSingleFileUpload({
	fieldName: "document",
	maxSize: MAX_PDF_SIZE,
	emptyMessage: "A non-empty PDF file is required",
	emptyCode: "PDF_REQUIRED",
	tooLargeMessage: "PDF must be 5 MB or smaller",
	tooLargeCode: "PDF_TOO_LARGE",
	invalidCode: "INVALID_MULTIPART",
});

export { uploadImage, uploadPdf, MAX_IMAGE_SIZE, MAX_PDF_SIZE };
