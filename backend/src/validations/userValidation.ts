import { z } from "zod";
import { paginationQuerySchema } from "./globalValidation.js";

export const usersQuerySchema = paginationQuerySchema.extend({
	q: z.string().trim().max(255).optional(),
});

export const updateMeSchema = z
	.object({
		displayName: z
			.string()
			.trim()
			.min(1, "Display name cannot be empty")
			.min(2, "Display name must be at least 2 characters")
			.max(30, "Display name must be at most 30 characters")
			.optional(),
		bio: z.string().trim().max(400, "Bio must be less than 400 characters").optional(),
		location: z
			.string()
			.trim()
			.max(100, "Location must be less than 100 characters")
			.optional(),
	})
	.strict()
	.refine(
		(data) =>
			!(
				data.displayName === undefined &&
				data.bio === undefined &&
				data.location === undefined
			),
		{
			message: "Provide at least one field to update",
		},
	);

export const updatePreferencesSchema = z
	.object({
		userLang: z.enum(["en", "ar", "fr"]).optional(),
		userTheme: z.enum(["system", "dark", "light"]).optional(),
	})
	.strict()
	.refine((data) => data.userLang !== undefined || data.userTheme !== undefined, {
		message: "Provide at least one field to update",
	});

export type UsersQueryInput = z.infer<typeof usersQuerySchema>;
export type UpdateMeInput = z.infer<typeof updateMeSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
