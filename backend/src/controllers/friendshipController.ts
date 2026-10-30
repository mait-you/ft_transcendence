import type { Request, Response } from "express";
import {
	fetchFriends,
	fetchFriendRequests,
	deleteFriendRequest,
	sendFriendRequest,
	acceptFriendRequest,
	rejectFriendRequest,
	removeFriendship,
} from "../services/friendshipService.js";
import {
	friendsQuerySchema,
	friendRequestSchema,
	friendshipActionSchema,
} from "../validations/friendshipValidation.js";
import { uuidSchema } from "../validations/globalValidation.js";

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

async function CancelFriendRequest(req: Request, res: Response) {
	try {
		const parsed = uuidSchema.safeParse(req.params.id);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const result = await deleteFriendRequest(req.user!.id, parsed.data);
		if (result.count === 0) {
			res.status(404).json({ status: "error", message: "Pending request not found" });
		} else {
			res.status(200).json({ status: "success", message: "Friend request canceled" });
		}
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

async function patchAcceptFriendRequest(req: Request, res: Response) {
	try {
		const parsed = friendshipActionSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const result = await acceptFriendRequest(req.user!.id, parsed.data);
		if ("error" in result) {
			let statusCode = 404;

			if (result.error === "FORBIDDEN") {
				statusCode = 403;
			} else if (result.error === "REQUEST_NOT_PENDING") {
				statusCode = 409;
			}

			res.status(statusCode).json({ status: "error", message: result.error });
		} else {
			res.status(200).json({ status: "success", data: result });
		}
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function patchRejectFriendRequest(req: Request, res: Response) {
	try {
		const parsed = friendshipActionSchema.safeParse(req.body);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}

		const result = await rejectFriendRequest(req.user!.id, parsed.data);
		if ("error" in result) {
			let statusCode = 404;

			if (result.error === "FORBIDDEN") {
				statusCode = 403;
			} else if (result.error === "REQUEST_NOT_PENDING") {
				statusCode = 409;
			}

			res.status(statusCode).json({ status: "error", message: result.error });
		} else {
			res.status(200).json({ status: "success", data: result });
		}
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		return res.status(500).json({ status: "error", message: "internal server error" });
	}
}

async function deleteFriendship(req: Request, res: Response) {
	try {
		const parsed = uuidSchema.safeParse(req.params.id);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: "Invalid friendship id",
			});
		}

		const result = await removeFriendship(req.user!.id, parsed.data);
		if ("error" in result) {
			let statusCode = 404;

			if (result.error === "FORBIDDEN") {
				statusCode = 403;
			} else if (result.error === "FRIENDSHIP_NOT_ACCEPTED") {
				statusCode = 409;
			}

			res.status(statusCode).json({ status: "error", message: result.error });
		} else {
			res.status(200).json({ status: "success", data: result });
		}
	} catch (err: unknown) {
		if (err instanceof Error) {
			console.error(err.message);
		}
		return res.status(500).json({ status: "error", message: "internal server error" });
	}
}

export {
	getFriends,
	getFriendRequests,
	CancelFriendRequest,
	postFriendRequest,
	patchAcceptFriendRequest,
	patchRejectFriendRequest,
	deleteFriendship,
};
