import { randomUUID } from "node:crypto";
import path from "node:path";
import fs from "fs-extra";
import sharp from "sharp";
import { uploadedImageUrlSchema } from "../validations/imageValidation.js";
import { AppError } from "./errors.js";

type ImageType = "avatar" | "banner";

const ALLOWED_FORMATS = ["jpeg", "png", "webp"];
const MAX_INPUT_PIXELS = 4096 * 4096;
const UPLOADS_ROOT = path.resolve("uploads");

const IMAGE_DIMENSIONS = {
	avatar: { width: 256, height: 256 },
	banner: { width: 1200, height: 360 },
};

const IMAGE_FOLDERS: Record<ImageType, string> = {
	avatar: "avatars",
	banner: "banners",
};

async function prepareImage(buffer: Buffer, type: ImageType): Promise<Buffer> {
	if (!buffer || buffer.length === 0) {
		throw new AppError(400, "Image file is required");
	}

	const image = sharp(buffer, { limitInputPixels: MAX_INPUT_PIXELS });

	const { format, width, height } = await image.metadata().catch(() => {
		throw new AppError(400, "Invalid or corrupted image file");
	});

	if (!format || !ALLOWED_FORMATS.includes(format)) {
		throw new AppError(400, "Only JPEG, PNG, and WebP images are allowed");
	}

	if (!width || !height) {
		throw new AppError(400, "Invalid image dimensions");
	}

	const target = IMAGE_DIMENSIONS[type];

	return image
		.rotate()
		.resize(target.width, target.height)
		.webp()
		.toBuffer()
		.catch(() => {
			throw new AppError(400, "Failed to process image");
		});
}

async function saveImage(buffer: Buffer, type: ImageType): Promise<string> {
	const folder = IMAGE_FOLDERS[type];
	const filename = `${randomUUID()}.webp`;
	const filePath = path.join(UPLOADS_ROOT, folder, filename);

	await fs.outputFile(filePath, buffer);

	return `/api/uploads/${folder}/${filename}`;
}

async function removeImage(url: string | null, type: ImageType): Promise<void> {
	const folder = IMAGE_FOLDERS[type];
	const parsed = uploadedImageUrlSchema(folder).safeParse(url);
	if (!parsed.success) return;
	const filePath = path.join(UPLOADS_ROOT, folder, `${parsed.data}.webp`);

	await fs.remove(filePath).catch((error: unknown) => {
		console.error("Failed to delete uploaded image", error);
	});
}

export { prepareImage, saveImage, removeImage, UPLOADS_ROOT };
export type { ImageType };
