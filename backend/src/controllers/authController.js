import bcrypt from "bcrypt";
import { findUserByEmail, createUser, updateRefreshToken, removeRefreshToken, getUserByRefreshToken } from "../services/authService.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import {registerSchema, loginSchema} from "../validations/authValidation.js";
import crypto from "crypto";

async function registerUser(req, res) {
	try {
		const parsed = registerSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({ status: "error", message: parsed.error.issues[0].message });
		}
		const { email, password } = parsed.data;
		const existUser = await findUserByEmail(email);
		if (existUser) {
			return res.status(409).json({status: "error", message: "Email is already registred"});
		}
		const saltRounds = 10;
		const hashedPassword = await bcrypt.hash(password, saltRounds);
		const displayName = email.split("@")[0];
		const newUser = await createUser(email, hashedPassword, displayName);
		res.status(201).json({ status: "success", data: newUser});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function loginUser(req, res) {
	try {
		const parsed = loginSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({ status: "error", message: parsed.error.issues[0].message });
		}
		const { email, password } = parsed.data;
		const user = await findUserByEmail(email);
		if (!user) {
			return res.status(401).json({ status: "error", message: "Invalid email or password"});
		}
		if (!user.is_active) {
			return res.status(403).json({ status: "error", message: "Your account has been deactivated"});
		}
		if (await bcrypt.compare(password, user.hashed_password)) {
			const accessToken = generateAccessToken(user.id, user.user_role);
			const refreshToken = generateRefreshToken(user.id);

			await updateRefreshToken(refreshToken, user.id);

			res.cookie("refreshToken", refreshToken, {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				sameSite: "lax",
				path: "/api/auth",
				maxAge: 7 * 24 * 60 * 60 * 1000
			});
			return res.status(200).json({ accessToken });
		}
		res.status(401).json({ status: "error", message: "Invalid email or password"});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({ status: "error", message: "Internal server error" });
	}
}

async function logoutUser(req, res) {
	try {
		const refreshToken = req.cookies?.refreshToken;
		if (refreshToken) {
			await removeRefreshToken(refreshToken);
		}
		res.clearCookie("refreshToken", {
			httpOnly: true,
			secure: false,
			sameSite: "lax",
			path: "/api/auth"
		} );
		res.status(200).json({ status: "success", message: "Logged out successfully"});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({ status: "error", message: "Internal server error" });
	}
}

async function refreshToken(req, res) {
	try {
		const refreshToken = req.cookies?.refreshToken;
		if (!refreshToken) {
			return res.status(401).json({ status: "fail", message: "No refresh token provided" });
		}
		try {
			verifyRefreshToken(refreshToken);
		} catch (err) {
			return res.status(403).json({ status: "error", message: "Invalid or expired refresh token" });
		}
		const user = await getUserByRefreshToken(refreshToken);
		if (!user) {
			return res.status(403).json({ status: "error", message: "Session expired or revoked" });
		}
		if (!user.is_active) {
			return res.status(403).json({ status: "error", message: "Your account has been deactivated"});
		}
		const accessToken = generateAccessToken(user.id, user.user_role);
		res.status(200).json({ accessToken});
	}
	catch(err) {
		console.error(err.message);
		res.status(500).json({ status: "error", message: "Internal server error" });
	}
}

function googleOAuth(req, res) {
	try {
		 const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
		const state = crypto.randomBytes(32).toString('hex');
		console.log(`state: ${state}`);
		res.cookie("oauth_state", state, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/api/auth",
			maxAge: 10 * 60 * 1000
		});
		const params = new URLSearchParams({
			client_id: process.env.GOOGLE_CLIENT_ID,
			redirect_uri: process.env.GOOGLE_CLIENT_REDIRECT_URI,
			response_type: "code",
			scope: "openid email profile",
			state: state,
		});
		console.log(params);
		res.redirect(`${GOOGLE_AUTH_URL}?${params.toString()}`)
	}
	catch (err) {
		console.error(err.message);
		res.status(500).json({ status: "error", message: "Internal server error" });
	}
}

async function googleCallback(req, res) {
	try {
		if (req.query.error) {
			return res.status(400).json({
				status: "error",
				message: req.query.error === "access_denied" ? "User cancelled Google login" : "Google authentication failed"
			});
		}

		const cookieState = req.cookies?.oauth_state;
		const { state, code } = req.query;
		if (!state || !cookieState || state !== cookieState) {
			return res.status(403).json({
				status: "error",
				message: "CSRF attack or expired session"
			});
		}

		if (!code) {
			return res.status(400).json({
				status: "error",
				message: "Missing authorization code"
			});
		}


		res.clearCookie("oauth_state", { path: "/api/auth" });


	}
	catch (err) {
		console.error(err.message);
		res.status(500).json({ status: "error", message: "Internal server error" });
	}
}

export {
	registerUser,
	loginUser,
	logoutUser,
	refreshToken,
	googleOAuth,
	googleCallback
};