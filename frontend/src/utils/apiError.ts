import { isAxiosError } from "axios";
import en from "@/i18n/locales/en.json";

type ErrorBody = { code?: unknown; message?: string | string[] };

export const getApiErrorMessage = (error: unknown, fallback: string) => {
	if (!isAxiosError<ErrorBody>(error)) {
		return fallback;
	}
	if (!error.response) {
		return "ApiErrors.NETWORK_ERROR";
	}
	const code = error.response.data?.code;
	if (typeof code === "string" && Object.hasOwn(en.ApiErrors, code)) {
		return `ApiErrors.${code}`;
	}
	// Endpoints that do not send a code yet still say something specific.
	const message = error.response.data?.message;
	return (Array.isArray(message) ? message[0] : message) ?? fallback;
};
