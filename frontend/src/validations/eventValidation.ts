import { z } from "zod";

const eventFormSchema = z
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
			.refine((val) => !val || val.startsWith("/api/uploads/"), {
				message: "Invalid image URL or upload path",
			})
			.optional()
			.nullable()
			.or(z.literal("")),

		startDate: z
			.string()
			.min(1, "Start date is required")
			.refine((val) => !val || !isNaN(new Date(val).getTime()), {
				message: "Invalid date format",
			}),

		endDate: z
			.string()
			.min(1, "End date is required")
			.refine((val) => !val || !isNaN(new Date(val).getTime()), {
				message: "Invalid date format",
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

export const createEventSchema = eventFormSchema
	.refine((data) => !data.startDate || new Date(data.startDate) > new Date(), {
		message: "Event start date must be in the future",
		path: ["startDate"],
	})
	.refine((data) => !data.endDate || new Date(data.endDate) > new Date(), {
		message: "Event end date must be in the future",
		path: ["endDate"],
	});

const toMinutes = (value: string) => Math.floor(new Date(value).getTime() / 60000);

export const getUpdateEventSchema = (original: { startDate: string; endDate: string }) =>
	eventFormSchema
		.refine(
			(data) =>
				!data.startDate ||
				new Date(data.startDate) > new Date() ||
				!original.startDate ||
				toMinutes(data.startDate) === toMinutes(original.startDate),
			{ message: "Event start date must be in the future", path: ["startDate"] },
		)
		.refine(
			(data) =>
				!data.endDate ||
				new Date(data.endDate) > new Date() ||
				!original.endDate ||
				toMinutes(data.endDate) === toMinutes(original.endDate),
			{ message: "Event end date must be in the future", path: ["endDate"] },
		);
