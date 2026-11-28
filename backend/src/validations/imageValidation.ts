import { z } from "zod";
import { uuidSchema } from "./globalValidation.js";

export const uploadedImageUrlSchema = (folder: string) => {
	const prefix = `/api/uploads/${folder}/`;

	return z
		.string()
		.startsWith(prefix)
		.endsWith(".webp")
		.transform((value) => value.slice(prefix.length, -".webp".length))
		.pipe(uuidSchema);
};
