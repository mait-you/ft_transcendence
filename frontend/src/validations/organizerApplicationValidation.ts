import type { TFunction } from "i18next";
import { z } from "zod";

export const getOrganizerApplicationSchema = (t: TFunction) =>
	z.object({
		reason: z
			.string()
			.trim()
			.min(1, t("BecomeOrganizer.reasonRequired"))
			.max(1000, t("BecomeOrganizer.reasonMax")),
	});
