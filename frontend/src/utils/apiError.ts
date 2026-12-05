import { isAxiosError } from "axios";
import i18n from "@/i18n";
import en from "@/i18n/locales/en.json";

type ErrorBody = { code?: unknown };

export const getApiErrorMessage = (error: unknown, fallback: string) => {
	if (!isAxiosError<ErrorBody>(error)) {
		return fallback;
	}
	if (!error.response) {
		return i18n.t("ApiErrors.NETWORK_ERROR");
	}
	const code = error.response.data?.code;
	if (typeof code === "string" && Object.hasOwn(en.ApiErrors, code)) {
		return i18n.t(`ApiErrors.${code}`);
	}
	return i18n.t("ApiErrors.UNKNOWN_API_ERROR");
};
