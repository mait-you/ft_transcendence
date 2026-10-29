import type { Request, Response } from "express";
import { fetchFriends } from "../services/friendshipService.js";
import { friendsQuerySchema } from "../validations/friendshipValidation.js";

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

export { getFriends };
