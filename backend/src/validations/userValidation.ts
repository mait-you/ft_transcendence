import { z } from "zod";

export const updateMeSchema = z
	.object({
		displayName: z
			.string()
			.trim()
			.min(1, "Display name cannot be empty")
			.max(255, "Display name must be less than 255 characters")
			.optional(),
		bio: z.string().trim().max(500, "Bio must be less than 500 characters").optional(),
		location: z
			.string()
			.trim()
			.max(255, "Location must be less than 255 characters")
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

export const updateAvatarSchema = z
	.object({
		avatarUrl: z
			.url("Invalid avatar URL")
			.max(255, "Avatar URL must be less than 255 characters"),
	})
	.strict()
	.refine((data) => data.avatarUrl.startsWith("https://"), {
		message: "Avatar URL must start with https://",
	});

export const updateBannerSchema = z
	.object({
		bannerUrl: z
			.url("Invalid banner URL")
			.max(255, "Banner URL must be less than 255 characters"),
	})
	.strict()
	.refine((data) => data.bannerUrl.startsWith("https://"), {
		message: "Banner URL must start with https://",
	});

export type UpdateMeInput = z.infer<typeof updateMeSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
export type UpdateAvatarInput = z.infer<typeof updateAvatarSchema>;
export type UpdateBannerInput = z.infer<typeof updateBannerSchema>;
