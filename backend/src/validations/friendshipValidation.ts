import { z } from "zod";
import { uuidSchema } from "./globalValidation.js";

export const friendsQuerySchema = z
	.object({
		page: z.coerce.number().int().min(1).default(1),
		limit: z.coerce.number().int().min(1).max(100).default(10),
	})
	.strict();

export const friendshipActionSchema = z
	.object({
		friendshipId: uuidSchema, // user UUID
	})
	.strict();

export const friendRequestSchema = z
	.object({
		targetUserId: uuidSchema, // friendship UUID
	})
	.strict();

export type FriendsQueryInput = z.infer<typeof friendsQuerySchema>;
export type FriendRequestInput = z.infer<typeof friendRequestSchema>;
export type FriendshipActionInput = z.infer<typeof friendshipActionSchema>;
