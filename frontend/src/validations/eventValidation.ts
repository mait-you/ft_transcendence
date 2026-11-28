import { z } from "zod";

export const createEventSchema = z
	.object({
		title: z
			.string()
			.trim()
			.min(1, "Title is required")
			.min(3, "Title must be at least 3 characters")
			.max(255, "Title must be less than 255 characters"),

		categoryId: z.string().trim().min(1, "Please select a category"),

		eventDesc: z
			.string()
			.trim()
			.max(1000, "Description must be less than 1000 characters")
			.optional()
			.nullable()
			.or(z.literal("")),

		coverImage: z
			.string()
			.trim()
			.url("Invalid image URL")
			.optional()
			.nullable()
			.or(z.literal("")),

		startDate: z
			.string()
			.min(1, "Start date is required")
			.refine((val) => !val || !isNaN(new Date(val).getTime()), {
				message: "Invalid date format",
			})
			.refine((val) => !val || new Date(val) > new Date(), {
				message: "Event start date must be in the future",
			}),

		endDate: z
			.string()
			.min(1, "End date is required")
			.refine((val) => !val || !isNaN(new Date(val).getTime()), {
				message: "Invalid date format",
			})
			.refine((val) => !val || new Date(val) > new Date(), {
				message: "Event end date must be in the future",
			}),

		eventLocation: z
			.string()
			.trim()
			.min(1, "Location is required")
			.max(255, "Location must be less than 255 characters"),

		eventCapacity: z
			.union([
				z
					.number()
					.int("Capacity must be an integer")
					.positive("Capacity must be greater than 0"),
				z
					.string()
					.trim()
					.refine((val) => {
						if (!val) {
							return true;
						}
						const num = Number(val);
						return Number.isInteger(num) && num > 0;
					}, "Capacity must be a positive integer"),
				z.null(),
				z.undefined(),
				z.literal(""),
			])
			.optional(),

		price: z.number("Price must be a number").min(0, "Price cannot be negative").default(0),
	})
	.refine(
		(data) => {
			if (!data.startDate || !data.endDate) {
				return true;
			}
			const start = new Date(data.startDate).getTime();
			const end = new Date(data.endDate).getTime();
			if (isNaN(start) || isNaN(end)) {
				return true;
			}
			return end > start;
		},
		{
			message: "End date must be after start date",
			path: ["endDate"],
		},
	);

export type CreateEventSchemaType = z.infer<typeof createEventSchema>;
