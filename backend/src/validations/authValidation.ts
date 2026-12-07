import { z } from "zod";

export const registerSchema = z.object({
	displayName: z
		.string()
		.trim()
		.min(1, "Name is required")
		.min(2, "Name must be at least 2 characters")
		.max(30, "Name is too long (max 30 characters)"),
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
