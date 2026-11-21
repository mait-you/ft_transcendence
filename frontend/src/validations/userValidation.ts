import { z } from "zod";

export const getProfileSchema = (t: (key: string, options?: { max: number }) => string) =>
	z.object({
		displayName: z
			.string()
			.trim()
			.min(1, t("Profile.displayNameRequired"))
			.max(80, t("Profile.displayNameMax", { max: 80 }))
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
