import { isAxiosError } from "axios";

type ErrorBody = { message?: string | string[] };

export const getApiErrorMessage = (error: unknown, fallback: string) => {
	if (!isAxiosError<ErrorBody>(error)) {
		return fallback;
	}
	const message = error.response?.data?.message;
	return (Array.isArray(message) ? message[0] : message) ?? fallback;
};
