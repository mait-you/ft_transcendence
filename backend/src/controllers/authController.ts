import bcrypt from "bcrypt";
import {
	findUserByEmail,
	createUser,
	updateRefreshToken,
	removeRefreshToken,
	getUserByRefreshToken,
} from "../services/authService.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import { registerSchema, loginSchema } from "../validations/authValidation.js";
import type { Request, Response } from "express";
import { Prisma } from "@prisma/client";

async function registerUser(req: Request, res: Response) {
	try {
		const parsed = registerSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				code: "VALIDATION_ERROR",
				message: parsed.error.issues[0].message,
			});
		}
		const { displayName, email, password } = parsed.data;
		const existUser = await findUserByEmail(email);
		if (existUser) {
			return res.status(409).json({
				status: "error",
				code: "EMAIL_ALREADY_EXISTS",
				message: "Email is already registered",
			});
		}
		const saltRounds = 10;
		const hashedPassword = await bcrypt.hash(password, saltRounds);
		const newUser = await createUser(email, hashedPassword, displayName, null);
		res.status(201).json({ status: "success", data: newUser });
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
			const isUsername = String(err.meta?.target ?? "").includes("username");
			return res.status(409).json({
				status: "error",
				code: isUsername ? "USERNAME_TAKEN" : "EMAIL_ALREADY_EXISTS",
				message: isUsername ? "Username is already taken" : "Email is already registered",
			});
		}

		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: "internal server error",
		});
	}
}

async function loginUser(req: Request, res: Response) {
	try {
		const parsed = loginSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				code: "VALIDATION_ERROR",
				message: parsed.error.issues[0].message,
			});
		}
		const { email, password, rememberMe } = parsed.data;
		const user = await findUserByEmail(email);
		if (!user) {
			return res.status(401).json({
				status: "error",
				code: "INVALID_CREDENTIALS",
				message: "Invalid email or password",
			});
		}
		if (!user.hashed_password) {
			return res.status(401).json({
				status: "error",
				code: "GOOGLE_ACCOUNT_ONLY",
				message: "Account registered with Google. Please log in using Google.",
			});
		}
		if (!user.is_active) {
			return res.status(403).json({
				status: "error",
				code: "USER_INACTIVE",
				message: "Your account has been deactivated",
			});
		}
		if (await bcrypt.compare(password, user.hashed_password)) {
			const accessToken = generateAccessToken(user.id, user.user_role);
			const refreshToken = generateRefreshToken(user.id, rememberMe);

			await updateRefreshToken(refreshToken, user.id);
			const cookieMaxAge = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
			res.cookie("refreshToken", refreshToken, {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				sameSite: "lax",
				path: "/api/auth",
				maxAge: cookieMaxAge,
			});
			return res.status(200).json({ accessToken });
		}
		res.status(401).json({
			status: "error",
			code: "INVALID_CREDENTIALS",
			message: "Invalid email or password",
		});
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: "Internal server error",
		});
	}
}

async function logoutUser(req: Request, res: Response) {
	try {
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
		res.status(200).json({ status: "success", message: "Logged out successfully" });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: "Internal server error",
		});
	}
}

async function refreshToken(req: Request, res: Response) {
	try {
		const refreshToken = req.cookies?.refreshToken;
		if (!refreshToken) {
			return res.status(401).json({
				status: "fail",
				code: "REFRESH_TOKEN_MISSING",
				message: "No refresh token provided",
			});
		}
		try {
			verifyRefreshToken(refreshToken);
		} catch {
			return res.status(403).json({
				status: "error",
				code: "INVALID_REFRESH_TOKEN",
				message: "Invalid or expired refresh token",
			});
		}
		const user = await getUserByRefreshToken(refreshToken);
		if (!user) {
			return res.status(403).json({
				status: "error",
				code: "SESSION_REVOKED",
				message: "Session expired or revoked",
			});
		}
		if (!user.is_active) {
			await removeRefreshToken(refreshToken);
			res.clearCookie("refreshToken", {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				sameSite: "lax",
				path: "/api/auth",
			});
			return res.status(403).json({
				status: "error",
				code: "USER_INACTIVE",
				message: "Your account has been deactivated",
			});
		}
		const accessToken = generateAccessToken(user.id, user.user_role);
		res.status(200).json({ accessToken });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({
			status: "error",
			code: "INTERNAL_SERVER_ERROR",
			message: "Internal server error",
		});
	}
}

export { registerUser, loginUser, logoutUser, refreshToken };
