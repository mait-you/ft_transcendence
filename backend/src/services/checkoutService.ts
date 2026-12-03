import { randomUUID } from "node:crypto";
import { prisma } from "../config/prisma.js";
import { stripe, toMinorUnits } from "../config/stripe.js";
import type { ticketPurchaseForm } from "../types/ticket.types.js";
import { AppError } from "../utils/errors.js";

async function createCheckoutSession(userId: string, data: ticketPurchaseForm) {
	const event = await prisma.events.findUnique({ where: { id: data.eventId } });
	if (!event) {
		throw new AppError(404, "Event not found");
	}
	if (!event.is_published || event.event_status !== "published") {
		throw new AppError(400, "Event is not available for booking");
	}
	if (event.start_date <= new Date()) {
		throw new AppError(400, "Event has already started");
	}
	if (event.price.lte(0)) {
		throw new AppError(400, "Free events do not need checkout");
	}
	if (event.remaining_tickets !== null && event.remaining_tickets <= 0) {
		throw new AppError(409, "No tickets remaining for this event");
	}

	const frontendUrl = process.env.FRONTEND_URL || "https://localhost:8443";
	const session = await stripe.checkout.sessions.create({
		mode: "payment",
		line_items: [
			{
				quantity: 1,
				price_data: {
					currency: "mad",
					unit_amount: toMinorUnits(event.price),
					product_data: { name: event.title },
				},
			},
		],
		success_url: `${frontendUrl}/events/${event.id}?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
		cancel_url: `${frontendUrl}/events/${event.id}?checkout=cancelled`,
		client_reference_id: userId,
		metadata: { userId, eventId: event.id },
	});

	if (!session.url) {
		throw new AppError(502, "Unable to start checkout");
	}

	try {
		const ticket = await prisma.$transaction(async (tx) => {
			if (event.remaining_tickets !== null && event.event_capacity !== null) {
				const reservation = await tx.events.updateMany({
					where: {
						id: data.eventId,
						remaining_tickets: { gt: 0 },
					},
					data: { remaining_tickets: { decrement: 1 } },
				});
				if (reservation.count !== 1) {
					throw new AppError(409, "No tickets remaining for this event");
				}
			}

			return tx.tickets.create({
				data: {
					first_name: data.firstName,
					last_name: data.lastName,
					email: data.email,
					phone_number: data.phoneNumber,
					user_id: userId,
					event_id: event.id,
					ticket_code: `tck_${randomUUID()}`,
					status: "pending",
					stripe_session_id: session.id,
				},
			});
		});

		return { url: session.url, sessionId: session.id, ticketId: ticket.id };
	} catch (err) {
		try {
			await stripe.checkout.sessions.expire(session.id);
		} catch {
			// Ignore expiration failures and preserve the transaction error.
		}
		throw err;
	}
}

export { createCheckoutSession };
