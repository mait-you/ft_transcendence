import { z } from "zod";

export const loginSchema = z.object({
	email: z
		.string()
		.trim()
		.toLowerCase()
		.min(1, "Email is required")
		.pipe(z.email("Invalid email format")),
	password: z
		.string()
		.min(1, "Password is required")
		.min(6, "Password must be at least 6 characters")
		.max(100, "Invalid Password)"),
});

export const registerSchema = z
	.object({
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
			.min(1, "Email is required")
			.pipe(z.email("Invalid email format")),
		password: z
			.string()
			.min(1, "Password is required")
			.min(6, "Password must be at least 6 characters")
			.max(100, "Password is too long (max 100 characters)"),
		confirmPassword: z.string().min(1, "Please confirm your password"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});
