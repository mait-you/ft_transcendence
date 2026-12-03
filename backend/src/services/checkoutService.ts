import { randomUUID } from "node:crypto";
import { Prisma } from "@prisma/client";
import Stripe from "stripe";
import { prisma } from "../config/prisma.js";
import { stripe, toMinorUnits } from "../config/stripe.js";
import type { ticketPurchaseForm } from "../types/ticket.types.js";
import { AppError } from "../utils/errors.js";

async function createCheckoutSession(userId: string, data: ticketPurchaseForm) {
	if (data.clientRequestId) {
		const existingTicket = await prisma.tickets.findFirst({
			where: { client_request_id: data.clientRequestId, user_id: userId },
		});
		if (existingTicket?.stripe_session_id) {
			const existingSession = await stripe.checkout.sessions.retrieve(
				existingTicket.stripe_session_id,
			);
			if (!existingSession.url) {
				throw new AppError(502, "Unable to retrieve checkout session");
			}
			return {
				url: existingSession.url,
				sessionId: existingSession.id,
				ticketId: existingTicket.id,
			};
		}
	}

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
	const [openForEvent, openTotal] = await Promise.all([
		prisma.tickets.count({
			where: { user_id: userId, event_id: event.id, status: "pending" },
		}),
		prisma.tickets.count({ where: { user_id: userId, status: "pending" } }),
	]);
	if (openForEvent >= 1) {
		throw new AppError(409, "You already have a checkout in progress for this event");
	}
	if (openTotal >= 3) {
		throw new AppError(409, "Too many checkouts in progress");
	}

	const frontendUrl = process.env.FRONTEND_URL || "https://localhost:8443";
	const sessionParams = {
		mode: "payment",
		allowed_payment_method_types: ["card"],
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
	};
	let session;
	try {
		session = data.clientRequestId
			? await stripe.checkout.sessions.create(sessionParams, {
					idempotencyKey: data.clientRequestId,
				})
			: await stripe.checkout.sessions.create(sessionParams);
	} catch (err) {
		const stripeError = err as { type?: string; code?: string; message?: string };
		const isIdempotencyConflict =
			stripeError.type === "idempotency_error" ||
			stripeError.type === "StripeIdempotencyError" ||
			stripeError.code === "idempotency_error" ||
			/idempotent requests can only be used with the same parameters/i.test(
				stripeError.message ?? "",
			);
		if (isIdempotencyConflict) {
			throw new AppError(409, "That request id is already in use");
		}
		if (err instanceof Stripe.errors.StripeError) {
			console.error(err.type, err.message);
			throw new AppError(502, "Payment provider error");
		}
		throw err;
	}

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
					amount_paid: event.price,
					currency: "mad",
					client_request_id: data.clientRequestId ?? null,
				},
			});
		});

		return { url: session.url, sessionId: session.id, ticketId: ticket.id };
	} catch (err) {
		if (
			data.clientRequestId &&
			err instanceof Prisma.PrismaClientKnownRequestError &&
			err.code === "P2002" &&
			(Array.isArray(err.meta?.target)
				? err.meta.target.includes("client_request_id")
				: err.meta?.target === "client_request_id")
		) {
			const existingTicket = await prisma.tickets.findFirst({
				where: { client_request_id: data.clientRequestId, user_id: userId },
			});
			if (existingTicket?.stripe_session_id) {
				const existingSession = await stripe.checkout.sessions.retrieve(
					existingTicket.stripe_session_id,
				);
				if (!existingSession.url) {
					throw new AppError(502, "Unable to retrieve checkout session");
				}
				return {
					url: existingSession.url,
					sessionId: existingSession.id,
					ticketId: existingTicket.id,
				};
			}
			throw new AppError(409, "That request id is already in use");
		}
		const claimed = await prisma.tickets.findUnique({
			where: { stripe_session_id: session.id },
			select: { id: true },
		});
		if (!claimed) {
			try {
				await stripe.checkout.sessions.expire(session.id);
			} catch {
				// Ignore expiration failures and preserve the transaction error.
			}
		}
		throw err;
	}
}

export { createCheckoutSession };
