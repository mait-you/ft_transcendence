import type { TFunction } from "i18next";
import { z } from "zod";

export const getProfileSchema = (t: TFunction) =>
	z.object({
		displayName: z
			.string()
			.trim()
			.min(1, t("Profile.displayNameRequired"))
			.min(2, t("Profile.displayNameMin", { min: 2 }))
			.max(30, t("Profile.displayNameMax", { max: 30 })),
	});

export type ProfileInput = z.infer<ReturnType<typeof getProfileSchema>>;
