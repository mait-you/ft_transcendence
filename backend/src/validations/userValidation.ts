import { z } from "zod";

export const updateMeSchema = z
	.object({
		displayName: z
			.string()
			.trim()
			.min(1, "Display name cannot be empty")
			.min(2, "Display name must be at least 2 characters")
			.max(30, "Display name must be at most 30 characters"),
	})
	.strict();

export const updatePreferencesSchema = z
	.object({
		userLang: z.enum(["en", "ar", "fr"]).optional(),
		userTheme: z.enum(["system", "dark", "light"]).optional(),
	})
	.strict()
	.refine((data) => data.userLang !== undefined || data.userTheme !== undefined, {
		message: "Provide at least one field to update",
	});

export type UpdateMeInput = z.infer<typeof updateMeSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
