import type { TFunction } from "i18next";
import { z } from "zod";
import { VALIDATION_LIMITS } from "./limits";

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
				.min(VALIDATION_LIMITS.DISPLAY_NAME_MIN, t("AuthValidation.nameMin"))
				.max(VALIDATION_LIMITS.DISPLAY_NAME_MAX, t("AuthValidation.nameMax")),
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
