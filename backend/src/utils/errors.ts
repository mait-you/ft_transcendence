import type { Response } from "express";
import { STATUS_CODES } from "node:http";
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

export const sendError = (res: Response, err: unknown, context: string) => {
	if (err instanceof AppError) {
		return res.status(err.statusCode).json({
			status: "error",
			...(err.code && { code: err.code }),
			message: err.message,
		});
	}
	console.error(`${context}: ${err}`);
	return res.status(500).json({
		status: "error",
		code: "INTERNAL_SERVER_ERROR",
		message: STATUS_CODES[500],
	});
};
