import { Prisma } from "@prisma/client";
import Stripe from "stripe";

import { AppError } from "../utils/errors.js";

let client: Stripe | undefined;

// Constructed on first use so the rest of the API can boot without a Stripe key.
export function getStripe(): Stripe {
	const secretKey = process.env.STRIPE_SECRET_KEY;
	if (!secretKey) {
		throw new AppError(503, "Payments are not configured");
	}
	client ??= new Stripe(secretKey);
	return client;
}

export function isStripeConfigured(): boolean {
	return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function toMinorUnits(amount: Prisma.Decimal | string | number): number {
	// MAD is a two-decimal currency.
	return Math.round(Number(amount) * 100);
}
