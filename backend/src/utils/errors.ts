import type { ExtendedError } from "socket.io";

export class AppError extends Error {
	constructor(
		public statusCode: number,
		message: string,
		public code?: string,
	) {
		super(message);
		this.name = "AppError";
	}
}

type SocketAuthErrorCode =
	"TOKEN_EXPIRED" | "TOKEN_INVALID" | "TOKEN_MISSING" | "USER_INACTIVE" | "AUTH_ERROR";

export const socketAuthError = (code: SocketAuthErrorCode, message: string): ExtendedError => {
	const err = new Error(message) as ExtendedError;
	err.data = { code };
	return err;
};
