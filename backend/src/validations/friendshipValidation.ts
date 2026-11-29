import { z } from "zod";
import { uuidSchema } from "./globalValidation.js";

export const friendRequestSchema = z
	.object({
		targetUserId: uuidSchema,
	})
	.strict();

export type FriendRequestInput = z.infer<typeof friendRequestSchema>;
