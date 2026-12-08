import { z } from "zod";
import { VALIDATION_LIMITS } from "./globalValidation.js";

export const registerSchema = z.object({
	displayName: z
		.string()
		.trim()
		.min(1, "Name is required")
		.min(
			VALIDATION_LIMITS.DISPLAY_NAME_MIN,
			`Name must be at least ${VALIDATION_LIMITS.DISPLAY_NAME_MIN} characters`,
		)
		.max(
			VALIDATION_LIMITS.DISPLAY_NAME_MAX,
			`Name is too long (max ${VALIDATION_LIMITS.DISPLAY_NAME_MAX} characters)`,
		),
	email: z
		.string()
		.trim()
		.toLowerCase()
		.max(255, "Email is too long (max 255 characters)")
		.pipe(z.email("Invalid email format")),
	password: z
		.string()
		.min(6, "Password must be at least 6 characters")
		.max(100, "Password is too long (max 100 characters)"),
});

export const loginSchema = z.object({
	email: z
		.string()
		.trim()
		.toLowerCase()
		.max(255, "Email is too long (max 255 characters)")
		.pipe(z.email("Invalid email format")),
	password: z.string().min(6, "Invalid Password").max(100, "Invalid Password"),
	rememberMe: z.boolean().optional().default(false),
});
