import { Prisma } from "@prisma/client";
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;

if (!secretKey) {
	throw new Error("STRIPE_SECRET_KEY is not defined");
}

export const stripe = new Stripe(secretKey);

export function toMinorUnits(amount: Prisma.Decimal | string | number): number {
	// MAD is a two-decimal currency.
	return Math.round(Number(amount) * 100);
}
