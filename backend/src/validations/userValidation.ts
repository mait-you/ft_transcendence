import { z } from "zod";
import { VALIDATION_LIMITS } from "./globalValidation.js";

export const updateMeSchema = z
	.object({
		displayName: z
			.string()
			.trim()
			.min(1, "Display name cannot be empty")
			.min(
				VALIDATION_LIMITS.DISPLAY_NAME_MIN,
				`Display name must be at least ${VALIDATION_LIMITS.DISPLAY_NAME_MIN} characters`,
			)
			.max(
				VALIDATION_LIMITS.DISPLAY_NAME_MAX,
				`Display name must be at most ${VALIDATION_LIMITS.DISPLAY_NAME_MAX} characters`,
			),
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
