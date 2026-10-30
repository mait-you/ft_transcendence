import { Prisma, ticket_status } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { calculateRemainingTickets } from "../utils/ticketInventory.js";
import type { Event, EventWithDetails, CreateEventParams } from "../types/event.types.js";

async function fetchAllEvents(): Promise<EventWithDetails[]> {
	const events = await prisma.events.findMany({
		where: {
			is_published: true,
			event_status: "published",
		},
		select: {
			id: true,
			title: true,
			event_desc: true,
			cover_image: true,
			start_date: true,
			end_date: true,
			event_location: true,
			price: true,
			is_published: true,
			categories: {
				select: {
					categorie_name: true,
				},
			},
			users: {
				select: {
					display_name: true,
					avatar_url: true,
					email: true,
				},
			},
		},
	});

	return events.map((e) => ({
		...e,
		price: e.price.toString(),
	}));
}

async function fetchEventById(id: string): Promise<EventWithDetails | null> {
	const event = await prisma.events.findUnique({
		where: { id },
		select: {
			id: true,
			title: true,
			event_desc: true,
			cover_image: true,
			start_date: true,
			end_date: true,
			event_location: true,
			price: true,
			is_published: true,
			event_status: true,
			organizer_id: true,
			categories: {
				select: {
					categorie_name: true,
				},
			},
			users: {
				select: {
					display_name: true,
					avatar_url: true,
					email: true,
				},
			},
		},
	});
	if (!event) return null;
	return {
		...event,
		price: event.price.toString(),
	};
}

async function createEventRecord({
	title,
	eventDesc = null,
	coverImage = null,
	startDate,
	endDate,
	eventLocation,
	eventCapacity,
	price = 0.0,
	isPublished = false,
	categoryId = null,
	organizerId,
}: CreateEventParams): Promise<Event> {
	const event = await prisma.events.create({
		data: {
			title,
			event_desc: eventDesc,
			cover_image: coverImage,
			start_date: startDate,
			end_date: endDate,
			event_location: eventLocation,
			event_capacity: eventCapacity,
			remaining_tickets: eventCapacity ?? null,
			price,
			is_published: isPublished,
			category_id: categoryId,
			organizer_id: organizerId,
		},
	});
	return {
		...event,
		price: event.price.toString(),
	};
}

async function updateEventRecord(id: string, data: Partial<CreateEventParams>): Promise<Event> {
	const updatedEvent = await prisma.$transaction(async (tx) => {
		let remainingTickets: number | null | undefined;

		if (data.eventCapacity !== undefined) {
			if (data.eventCapacity === null) {
				remainingTickets = null;
			} else {
				const soldTickets = await tx.tickets.count({
					where: {
						event_id: id,
						status: { not: ticket_status.cancelled },
					},
				});
				remainingTickets = calculateRemainingTickets(data.eventCapacity, soldTickets);
			}
		}

		return tx.events.update({
			where: { id },
			data: {
				title: data.title,
				event_desc: data.eventDesc,
				cover_image: data.coverImage,
				start_date: data.startDate,
				end_date: data.endDate,
				event_location: data.eventLocation,
				event_capacity: data.eventCapacity,
				remaining_tickets: remainingTickets,
				price: data.price,
				is_published: data.isPublished,
				category_id: data.categoryId,
			},
		});
	});
	return { ...updatedEvent, price: updatedEvent.price.toString() };
}

async function deleteEventRecord(id: string): Promise<{ id: string } | null> {
	try {
		const event = await prisma.events.delete({
			where: { id },
			select: { id: true },
		});
		return event;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

async function submitEventRecord(id: string): Promise<Event | null> {
	try {
		const event = await prisma.events.update({
			where: {
				id,
				event_status: { in: ["draft", "rejected"] },
			},
			data: {
				event_status: "pending",
			},
		});
		return { ...event, price: event.price.toString() };
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

async function publishEventRecord(id: string): Promise<Event | null> {
	try {
		const event = await prisma.events.update({
			where: {
				id,
				event_status: "approved",
			},
			data: {
				event_status: "published",
				is_published: true,
			},
		});
		return { ...event, price: event.price.toString() };
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

async function unpublishEventRecord(id: string): Promise<Event | null> {
	try {
		const event = await prisma.events.update({
			where: {
				id,
				event_status: "published",
			},
			data: {
				event_status: "draft",
				is_published: false,
			},
		});
		return { ...event, price: event.price.toString() };
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

/**
 * Fill remaining_tickets for events created before inventory tracking existed.
 * Events with a null capacity are unlimited and stay null. Cancelled tickets do
 * not count as sold, and inventory is clamped to zero if capacity was reduced.
 */
async function backfillRemainingTickets(): Promise<number> {
	const events = await prisma.events.findMany({
		where: {
			event_capacity: { not: null },
			remaining_tickets: null,
		},
		select: {
			id: true,
			event_capacity: true,
		},
	});

	let count = 0;
	for (const event of events) {
		const soldTickets = await prisma.tickets.count({
			where: {
				event_id: event.id,
				status: { not: ticket_status.cancelled },
			},
		});
		await prisma.events.update({
			where: { id: event.id },
			data: {
				remaining_tickets: calculateRemainingTickets(event.event_capacity, soldTickets),
			},
		});
		count++;
	}
	return count;
}

async function autoCompleteEvent(): Promise<number> {
	const result = await prisma.events.updateMany({
		where: {
			event_status: "published",
			end_date: { lt: new Date() },
		},
		data: {
			event_status: "completed",
			is_published: false,
		},
	});
	return result.count;
}

export {
	fetchAllEvents,
	fetchEventById,
	createEventRecord,
	updateEventRecord,
	deleteEventRecord,
	submitEventRecord,
	publishEventRecord,
	unpublishEventRecord,
	backfillRemainingTickets,
	autoCompleteEvent,
};
