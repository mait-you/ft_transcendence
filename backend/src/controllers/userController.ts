import {
	fetchAllUsers,
	fetchUserById,
	fetchMeById,
	updateMe,
	updatePreferences,
	updateUserAvatar,
	removeUserAvatar,
	updateUserBanner,
	removeUserBanner,
} from "../services/userService.js";
import { uuidSchema } from "../validations/globalValidation.js";
import { updateMeSchema, updatePreferencesSchema } from "../validations/userValidation.js";
import { AppError } from "../utils/errors.js";
import type { Request, Response } from "express";

async function getUsers(req: Request, res: Response): Promise<void> {
	try {
		const users = await fetchAllUsers();
		res.status(200).json({ status: "success", data: users });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function getUser(req: Request, res: Response): Promise<void | Response> {
	try {
		const parsed = uuidSchema.safeParse(req.params.id);
		if (!parsed.success) {
			return res.status(400).json({ status: "error", message: "Invalid user id" });
		}
		const user = await fetchUserById(parsed.data);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function getMe(req: Request, res: Response): Promise<void | Response> {
	try {
		if (!req.user) {
			return res.status(401).json({ status: "error", message: "Unauthorized" });
		}
		const user = await fetchMeById(req.user.id);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function putMe(req: Request, res: Response): Promise<void | Response> {
	try {
		const parsed = updateMeSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const user = await updateMe(req.user!.id, parsed.data);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function putPreferences(req: Request, res: Response): Promise<void | Response> {
	try {
		const parsed = updatePreferencesSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const user = await updatePreferences(req.user!.id, parsed.data);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function putAvatar(req: Request, res: Response): Promise<void | Response> {
	try {
		if (!req.file) {
			return res.status(400).json({
				status: "error",
				message: "Image file is required",
			});
		}
		const user = await updateUserAvatar(req.user!.id, req.file.buffer);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof AppError) {
			console.error(err.message);
			return res.status(err.statusCode).json({ status: "error", message: err.message });
		}
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function deleteAvatar(req: Request, res: Response): Promise<void | Response> {
	try {
		const user = await removeUserAvatar(req.user!.id);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function putBanner(req: Request, res: Response): Promise<void | Response> {
	try {
		if (!req.file) {
			return res.status(400).json({
				status: "error",
				message: "Image file is required",
			});
		}
		const user = await updateUserBanner(req.user!.id, req.file.buffer);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof AppError) {
			console.error(err.message);
			return res.status(err.statusCode).json({ status: "error", message: err.message });
		}
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function deleteBanner(req: Request, res: Response): Promise<void | Response> {
	try {
		const user = await removeUserBanner(req.user!.id);
		if (!user) {
			return res.status(404).json({ status: "error", message: "user not found" });
		}
		res.status(200).json({ status: "success", data: user });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

export {
	getUsers,
	getUser,
	getMe,
	putMe,
	putPreferences,
	putAvatar,
	deleteAvatar,
	putBanner,
	deleteBanner,
};
