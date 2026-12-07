import type { TFunction } from "i18next";
import { z } from "zod";

export const getLoginSchema = (t: TFunction) =>
	z.object({
		email: z
			.string()
			.trim()
			.toLowerCase()
			.min(1, t("AuthValidation.emailRequired"))
			.max(255, t("AuthValidation.emailMax"))
			.pipe(z.email(t("AuthValidation.emailInvalid"))),
		password: z
			.string()
			.min(1, t("AuthValidation.passwordRequired"))
			.min(6, t("AuthValidation.passwordMin"))
			.max(100, t("AuthValidation.passwordInvalid")),
	});

export const getRegisterSchema = (t: TFunction) =>
	z
		.object({
			displayName: z
				.string()
				.trim()
				.min(1, t("AuthValidation.nameRequired"))
				.min(2, t("AuthValidation.nameMin"))
				.max(30, t("AuthValidation.nameMax")),
			email: z
				.string()
				.trim()
				.toLowerCase()
				.min(1, t("AuthValidation.emailRequired"))
				.max(255, t("AuthValidation.emailMax"))
				.pipe(z.email(t("AuthValidation.emailInvalid"))),
			password: z
				.string()
				.min(1, t("AuthValidation.passwordRequired"))
				.min(6, t("AuthValidation.passwordMin"))
				.max(100, t("AuthValidation.passwordMax")),
			confirmPassword: z.string().min(1, t("AuthValidation.confirmPasswordRequired")),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: t("AuthValidation.passwordsDoNotMatch"),
			path: ["confirmPassword"],
		});
