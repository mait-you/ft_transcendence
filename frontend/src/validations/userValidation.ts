import type { TFunction } from "i18next";
import { z } from "zod";
import { VALIDATION_LIMITS } from "./limits";

export const getProfileSchema = (t: TFunction) =>
	z.object({
		displayName: z
			.string()
			.trim()
			.min(1, t("Profile.displayNameRequired"))
			.min(
				VALIDATION_LIMITS.DISPLAY_NAME_MIN,
				t("Profile.displayNameMin", { min: VALIDATION_LIMITS.DISPLAY_NAME_MIN }),
			)
			.max(
				VALIDATION_LIMITS.DISPLAY_NAME_MAX,
				t("Profile.displayNameMax", { max: VALIDATION_LIMITS.DISPLAY_NAME_MAX }),
			)
			.optional(),
		bio: z
			.string()
			.trim()
			.max(400, t("Profile.bioMax", { max: 400 }))
			.optional(),
		location: z
			.string()
			.trim()
			.max(100, t("Profile.locationMax", { max: 100 }))
			.optional(),
	});

export type ProfileInput = z.infer<ReturnType<typeof getProfileSchema>>;
