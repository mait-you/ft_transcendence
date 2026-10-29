import type { Request, Response } from "express";
import {
	fetchFriends,
	fetchFriendRequests,
	sendFriendRequest,
} from "../services/friendshipService.js";
import { friendsQuerySchema, friendRequestSchema } from "../validations/friendshipValidation.js";

async function getFriends(req: Request, res: Response) {
	try {
		const parsed = friendsQuerySchema.safeParse(req.query);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const friends = await fetchFriends(req.user!.id, parsed.data);
		res.status(200).json({ status: "success", data: friends });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function getFriendRequests(req: Request, res: Response) {
	try {
		const parsed = friendsQuerySchema.safeParse(req.query);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const friends = await fetchFriendRequests(req.user!.id, parsed.data);
		res.status(200).json({ status: "success", data: friends });
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function postFriendRequest(req: Request, res: Response) {
	try {
		const parsed = friendRequestSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const result = await sendFriendRequest(req.user!.id, parsed.data);
		if ("error" in result) {
			let statusCode = 404;

			if (result.error === "SELF_REQUEST") {
				statusCode = 400;
			} else if (result.error === "RELATIONSHIP_EXISTS") {
				statusCode = 409;
			}

			res.status(statusCode).json({ status: "error", message: result.error });
		} else {
			res.status(201).json({ status: "success", data: result });
		}
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

export { getFriends, getFriendRequests, postFriendRequest };
