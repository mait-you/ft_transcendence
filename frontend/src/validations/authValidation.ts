import { z } from "zod";

import i18n from "@/i18n";

export const getLoginSchema = (t: (key: string) => string = (key) => i18n.t(key)) =>
	z.object({
		email: z
			.string()
			.trim()
			.toLowerCase()
			.min(1, t("AuthValidation.emailRequired"))
			.pipe(z.email(t("AuthValidation.emailInvalid"))),
		password: z
			.string()
			.min(1, t("AuthValidation.passwordRequired"))
			.min(6, t("AuthValidation.passwordMin"))
			.max(100, t("AuthValidation.passwordInvalid")),
	});

export const getRegisterSchema = (t: (key: string) => string = (key) => i18n.t(key)) =>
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

export const loginSchema = getLoginSchema();
export const registerSchema = getRegisterSchema();
