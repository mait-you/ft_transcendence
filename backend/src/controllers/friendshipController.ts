import type { Request, Response } from "express";
import {
	fetchFriends,
	fetchFriendRequests,
	fetchOutgoingFriendRequests,
	deleteFriendRequest,
	sendFriendRequest,
	acceptFriendRequest,
	rejectFriendRequest,
	removeFriendship,
} from "../services/friendshipService.js";
import { friendRequestSchema } from "../validations/friendshipValidation.js";
import { paginationQuerySchema, uuidSchema } from "../validations/globalValidation.js";
import { AppError } from "../utils/errors.js";

function handleError(res: Response, err: unknown) {
	if (err instanceof AppError) {
		return res.status(err.statusCode).json({ status: "error", message: err.message });
	}
	if (err instanceof Error) {
		console.error(err.message);
	}
	return res.status(500).json({ status: "error", message: "internal server error" });
}

async function getFriends(req: Request, res: Response) {
	try {
		const parsed = paginationQuerySchema.safeParse(req.query);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const { friends, pageCount, totalCount } = await fetchFriends(req.user!.id, parsed.data);
		res.status(200).json({
			status: "success",
			data: friends,
			meta: {
				page: parsed.data.page,
				limit: parsed.data.limit,
				totalPages: pageCount,
				totalItems: totalCount,
			},
		});
	} catch (err: unknown) {
		return handleError(res, err);
	}
}

async function getFriendRequests(req: Request, res: Response) {
	try {
		const parsed = paginationQuerySchema.safeParse(req.query);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const { requests, pageCount, totalCount } = await fetchFriendRequests(
			req.user!.id,
			parsed.data,
		);
		res.status(200).json({
			status: "success",
			data: requests,
			meta: {
				page: parsed.data.page,
				limit: parsed.data.limit,
				totalPages: pageCount,
				totalItems: totalCount,
			},
		});
	} catch (err: unknown) {
		return handleError(res, err);
	}
}

async function getOutgoingFriendRequests(req: Request, res: Response) {
	try {
		const parsed = paginationQuerySchema.safeParse(req.query);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const { requests, pageCount, totalCount } = await fetchOutgoingFriendRequests(
			req.user!.id,
			parsed.data,
		);
		res.status(200).json({
			status: "success",
			data: requests,
			meta: {
				page: parsed.data.page,
				limit: parsed.data.limit,
				totalPages: pageCount,
				totalItems: totalCount,
			},
		});
	} catch (err: unknown) {
		return handleError(res, err);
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
		res.status(200).json({ status: "success", data: result });
	} catch (err: unknown) {
		return handleError(res, err);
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
		res.status(201).json({ status: "success", data: result });
	} catch (err: unknown) {
		return handleError(res, err);
	}
}

async function patchAcceptFriendRequest(req: Request, res: Response) {
	try {
		const parsed = uuidSchema.safeParse(req.params.id);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}
		const result = await acceptFriendRequest(req.user!.id, parsed.data);
		res.status(200).json({ status: "success", data: result });
	} catch (err: unknown) {
		return handleError(res, err);
	}
}

async function patchRejectFriendRequest(req: Request, res: Response) {
	try {
		const parsed = uuidSchema.safeParse(req.params.id);
		if (!parsed.success) {
			return res.status(400).json({
				status: "error",
				message: parsed.error.issues.map((issue) => issue.message),
			});
		}

		const result = await rejectFriendRequest(req.user!.id, parsed.data);
		res.status(200).json({ status: "success", data: result });
	} catch (err: unknown) {
		return handleError(res, err);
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
		res.status(200).json({ status: "success", data: result });
	} catch (err: unknown) {
		return handleError(res, err);
	}
}

export {
	getFriends,
	getFriendRequests,
	getOutgoingFriendRequests,
	CancelFriendRequest,
	postFriendRequest,
	patchAcceptFriendRequest,
	patchRejectFriendRequest,
	deleteFriendship,
};
