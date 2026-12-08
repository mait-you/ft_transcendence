import { ticketPurchaseForm, ticketQuerySchema } from "../validations/ticketValidation.js";
import z from "zod";

export type ticketPurchaseForm = z.infer<typeof ticketPurchaseForm>;
export type TicketQuery = z.infer<typeof ticketQuerySchema>;
