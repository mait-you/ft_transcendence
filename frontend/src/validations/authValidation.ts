import { z } from "zod";

import i18n from "@/i18n";

type Translator = (key: string) => string;

export const getLoginSchema = (t: Translator = (key) => i18n.t(key)) =>
	z.object({
		email: z
			.string()
			.trim()
			.toLowerCase()
			.min(1, t("auth.validation.emailRequired"))
			.pipe(z.email(t("auth.validation.emailInvalid"))),
		password: z
			.string()
			.min(1, t("auth.validation.passwordRequired"))
			.min(6, t("auth.validation.passwordMin"))
			.max(100, t("auth.validation.passwordInvalid")),
	});

export const getRegisterSchema = (t: Translator = (key) => i18n.t(key)) =>
	z
		.object({
			displayName: z
				.string()
				.trim()
				.min(1, t("auth.validation.nameRequired"))
				.min(2, t("auth.validation.nameMin"))
				.max(30, t("auth.validation.nameMax")),
			email: z
				.string()
				.trim()
				.toLowerCase()
				.min(1, t("auth.validation.emailRequired"))
				.pipe(z.email(t("auth.validation.emailInvalid"))),
			password: z
				.string()
				.min(1, t("auth.validation.passwordRequired"))
				.min(6, t("auth.validation.passwordMin"))
				.max(100, t("auth.validation.passwordMax")),
			confirmPassword: z.string().min(1, t("auth.validation.confirmPasswordRequired")),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: t("auth.validation.passwordsDoNotMatch"),
			path: ["confirmPassword"],
		});

export const loginSchema = getLoginSchema();
export const registerSchema = getRegisterSchema();
