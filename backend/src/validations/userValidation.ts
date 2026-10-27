import { z } from "zod";

export const updateMeSchema = z
	.object({
		displayName: z.string().trim().min(1).max(255),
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

export const updateAvatarSchema = z
	.object({
		avatarUrl: z
			.string()
			.trim()
			.url("Invalid avatar URL")
			.max(255, "Avatar URL must be less than 255 characters")
			.refine((url) => url.startsWith("https://"), {
				message: "Avatar URL must start with https://",
			}),
	})
	.strict();

export type UpdateMeInput = z.infer<typeof updateMeSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
export type UpdateAvatarInput = z.infer<typeof updateAvatarSchema>;
