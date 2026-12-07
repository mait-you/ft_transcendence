import type { TFunction } from "i18next";
import { z } from "zod";

export const getProfileSchema = (t: TFunction) =>
	z.object({
		displayName: z
			.string()
			.trim()
			.min(1, t("Profile.displayNameRequired"))
			.min(2, t("Profile.displayNameMin", { min: 2 }))
			.max(30, t("Profile.displayNameMax", { max: 30 }))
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
