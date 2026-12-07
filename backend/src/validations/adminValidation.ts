import { z } from "zod";
import { EVENT_STATUS } from "./eventValidation.js";
import { paginationQuerySchema } from "./globalValidation.js";

const ROLES = ["ADMIN", "ORGANIZER", "USER"] as const;

const APPLICATION_STATUS = ["pending", "approved", "rejected"] as const;

export const UserQuerySchema = paginationQuerySchema.extend({
	role: z.string().trim().toUpperCase().pipe(z.enum(ROLES)).optional(),
	status: z
		.string()
		.trim()
		.toLowerCase()
		.pipe(z.enum(["active", "inactive"]))
		.optional(),
	search: z.string().trim().max(255).optional(),
});

export const roleSchema = z.object({
	role: z.string().trim().toUpperCase().pipe(z.enum(ROLES)),
});

export const statusSchema = z.object({
	isActive: z.boolean(),
});

export const EventQuerySchema = paginationQuerySchema.extend({
	status: z.string().trim().toLowerCase().pipe(z.enum(EVENT_STATUS)).optional(),
	search: z.string().trim().max(255).optional(),
});

export const OrganizerApplicationQuerySchema = z
	.object({
		page: z.coerce.number().int().min(1).max(1000).optional(),
		limit: z.coerce.number().int().min(1).max(100).optional(),
		status: z.string().trim().toLowerCase().pipe(z.enum(APPLICATION_STATUS)).optional(),
		search: z.string().trim().max(255).optional(),
	})
	.strict();

export const rejectEventSchema = z.object({
	reason: z
		.string()
		.trim()
		.min(5, "Rejection reason must be at least 5 characters")
		.max(500, "Rejection reason must be at most 500 characters"),
});

export const rangeSchema = z.enum(["7d", "30d", "90d"]).default("7d");
