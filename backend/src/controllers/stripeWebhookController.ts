import { type Request, type Response } from "express";
import { stripe } from "../config/stripe.js";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/errors.js";
import {
	activateTicketForSession,
	releasePendingTicket,
} from "../services/checkoutFulfilmentService.js";

const stripeWebhook = async (req: Request, res: Response) => {
	const secret = process.env.STRIPE_WEBHOOK_SECRET;
	if (!secret) {
		console.error("STRIPE_WEBHOOK_SECRET is not defined");
		return res.status(500).json({ status: "error" });
	}

	let event;
	try {
		event = stripe.webhooks.constructEvent(
			req.body as Buffer,
			req.headers["stripe-signature"] as string,
			secret,
		);
	} catch (err) {
		console.error("Invalid Stripe webhook signature:", err);
		return res.status(400).json({ status: "error" });
	}

	try {
		if (event.type === "checkout.session.completed") {
			const session = event.data.object;
			await activateTicketForSession(session.id);
		} else if (event.type === "checkout.session.expired") {
			const session = event.data.object;
			const ticket = await prisma.tickets.findUnique({
				where: { stripe_session_id: session.id },
				select: { id: true },
			});
			if (ticket) {
				await releasePendingTicket(ticket.id);
			}
		}
	} catch (err) {
		console.error(`[Stripe webhook] Failed to handle ${event.type}:`, err);
		if (err instanceof AppError && err.statusCode >= 400 && err.statusCode < 500) {
			return res.status(200).json({ received: true });
		}
		return res.status(500).json({ status: "error" });
	}

	return res.status(200).json({ received: true });
};

export { stripeWebhook };
