import type { TFunction } from "i18next";
import { z } from "zod";

export const getCheckoutFormSchema = (t: TFunction) =>
	z.object({
		firstName: z
			.string()
			.trim()
			.min(1, t("EventDetails.purchase.required"))
			.max(50, t("EventDetails.purchase.nameMax", { max: 50 })),
		lastName: z
			.string()
			.trim()
			.min(1, t("EventDetails.purchase.required"))
			.max(50, t("EventDetails.purchase.nameMax", { max: 50 })),
		email: z
			.string()
			.trim()
			.max(255, t("EventDetails.purchase.emailMax", { max: 255 }))
			.pipe(z.email(t("EventDetails.purchase.invalidEmail"))),
		phoneNumber: z
			.string()
			.trim()
			.refine((val) => val === "" || /^(06|07)\d{8}$/.test(val), {
				message: t("EventDetails.purchase.invalidPhone"),
			})
			.optional(),
	});

export type CheckoutForm = z.infer<ReturnType<typeof getCheckoutFormSchema>>;
