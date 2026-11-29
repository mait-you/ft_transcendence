import { z } from "zod";

const baseEventSchema = z.object({
	title: z
		.string()
		.trim()
		.min(3, "Title must be at least 3 characters")
		.max(255, "Title must be less than 255 characters"),

	eventDesc: z
		.string()
		.trim()
		.max(1000, "Description must be less than 1000 characters")
		.optional()
		.nullable(),

	coverImage: z
		.string()
		.trim()
		.refine((val) => !val || val.startsWith("/api/uploads/") || /^https?:\/\//.test(val), {
			message: "Invalid image URL or upload path",
		})
		.optional()
		.nullable()
		.or(z.literal("")),

	startDate: z.iso.datetime("Invalid date format").refine((date) => new Date(date) > new Date(), {
		message: "Event start date must be in the future",
	}),

	endDate: z.iso.datetime("Invalid date format").refine((date) => new Date(date) > new Date(), {
		message: "Event end date must be in the future",
	}),

	eventLocation: z
		.string()
		.trim()
		.min(1, "Location is required")
		.max(255, "Location must be less than 255 characters"),

	eventCapacity: z
		.number()
		.int("Capacity must be an integer")
		.positive("Capacity must be greater than 0")
		.optional()
		.nullable(),

	price: z.number().min(0, "Price cannot be negative"),

	categoryId: z.uuid("Invalid category ID format").optional().nullable(),
});

export const createEventSchema = baseEventSchema
	.extend({
		price: z.number().min(0, "Price cannot be negative").default(0),
	})
	.refine((data) => new Date(data.endDate) > new Date(data.startDate), {
		message: "End date must be after start date",
	});

export const updateEventSchema = baseEventSchema.partial();
