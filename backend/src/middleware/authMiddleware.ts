import { verifyAccessToken } from "../utils/jwt.js";
import { checkUserById } from "../services/userService.js";
import { removeRefreshToken } from "../services/authService.js";
import type { Request, Response, NextFunction } from "express";

async function authenticateUser(
	req: Request,
	res: Response,
	next: NextFunction,
): Promise<void | Response> {
	const authHeader = req.headers["authorization"];
	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return res.status(401).json({ status: "error", message: "access token required" });
	}
	const token = authHeader.split(" ")[1];
	try {
		const payload = verifyAccessToken(token);
		req.user = payload;
		const user = await checkUserById(payload.id);
		if (!user || !user.is_active) {
			const refreshToken = req.cookies?.refreshToken;
			if (refreshToken) {
				await removeRefreshToken(refreshToken);
			}
			res.clearCookie("refreshToken", {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				sameSite: "lax",
				path: "/api/auth",
			});
			return res
				.status(403)
				.json({ status: "error", message: "Your account has been deactivated" });
		}
		next();
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(401).json({ status: "error", message: "Invalid or expired token" });
	}
}

async function optionalAuthenticateUser(
	req: Request,
	res: Response,
	next: NextFunction,
): Promise<void> {
	const authHeader = req.headers["authorization"];
	if (authHeader && authHeader.startsWith("Bearer ")) {
		const token = authHeader.split(" ")[1];
		try {
			const payload = verifyAccessToken(token);
			const user = await checkUserById(payload.id);
			if (user && user.is_active) {
				req.user = payload;
			}
		} catch {
			// Ignore invalid or expired token
		}
	}
	next();
}

export { authenticateUser, optionalAuthenticateUser };
