import { type Response, type Request } from "express";
import { STATUS_CODES } from "http";
import { stripBlankQueryParams, uuidSchema } from "../validations/globalValidation.js";
import {
	canCancelTicket,
	fetchUserTickets,
	fetchUserTicketById,
	createTicketRecord,
	fetchOrganizerTickets,
	fetchOrganizerTicketByCode,
	updateTicketById,
} from "../services/ticketService.js";
import {
	ticketPurchaseForm,
	ticketCheckInFormSchema,
	ticketQuerySchema,
} from "../validations/ticketValidation.js";
import { AppError, sendError } from "../utils/errors.js";
import { ticket_status } from "@prisma/client";

const parseTicketQuery = (req: Request) => {
	const parsed = ticketQuerySchema.safeParse(
		stripBlankQueryParams(req.query as Record<string, unknown>),
	);
	if (!parsed.success) {
		throw new AppError(400, parsed.error.issues[0].message, "VALIDATION_ERROR");
	}
	return parsed.data;
};

const getUserTickets = async (req: Request, res: Response) => {
	try {
		const query = parseTicketQuery(req);
		const userId = req.user!.id;
		const { tickets, pageCount, totalCount } = await fetchUserTickets(userId, query);
		res.status(200).json({
			status: "success",
			message: STATUS_CODES[200],
			data: tickets,
			meta: {
				page: query.page,
				limit: query.limit,
				totalPages: pageCount,
				totalItems: totalCount,
			},
		});
	} catch (err) {
		return sendError(res, err, "Error getting user tickets");
	}
};

const createUserTicket = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const parsed = ticketPurchaseForm.safeParse(req.body);
		if (!parsed.success) {
			throw new AppError(400, STATUS_CODES[400]!, "VALIDATION_ERROR");
		}
		const purchaseForm = parsed.data;

		const ticket = await createTicketRecord(purchaseForm, userId);
		res.status(201).json({ status: "success", message: STATUS_CODES[201], data: ticket });
	} catch (err) {
		return sendError(res, err, "Error creating user ticket");
	}
};

const cancelUserTicket = async (req: Request, res: Response) => {
	try {
		const userId = req.user!.id;
		const parsed = uuidSchema.safeParse(req.params.id);

		if (!parsed.success) {
			throw new AppError(400, STATUS_CODES[400]!, "VALIDATION_ERROR");
		}

		const ticket = await fetchUserTicketById(parsed.data, userId);
		if (!ticket) {
			throw new AppError(404, STATUS_CODES[404]!, "NOT_FOUND");
		}
		if (ticket.status !== ticket_status.active) {
			throw new AppError(409, STATUS_CODES[409]!, "CONFLICT");
		}
		if (!canCancelTicket(ticket.status, ticket.events)) {
			throw new AppError(400, STATUS_CODES[400]!, "VALIDATION_ERROR");
		}

		const cancelledTicket = await updateTicketById(ticket.id, userId, ticket_status.cancelled);
		res.status(200).json({
			status: "success",
			message: STATUS_CODES[200],
			data: cancelledTicket,
		});
	} catch (err) {
		return sendError(res, err, "Error cancelling user ticket");
	}
};

const getOrgAllTickets = async (req: Request, res: Response) => {
	try {
		const query = parseTicketQuery(req);
		const userId = req.user!.id;
		const { tickets, pageCount, totalCount, soldItems } = await fetchOrganizerTickets(
			userId,
			query,
		);
		res.status(200).json({
			status: "success",
			message: STATUS_CODES[200],
			data: tickets,
			meta: {
				page: query.page,
				limit: query.limit,
				totalPages: pageCount,
				totalItems: totalCount,
				soldItems,
			},
		});
	} catch (err) {
		return sendError(res, err, "Error getting organization tickets");
	}
};

const checkinTicket = async (req: Request, res: Response) => {
	try {
		const parsed = ticketCheckInFormSchema.safeParse(req.body);
		if (!parsed.success) {
			throw new AppError(400, STATUS_CODES[400]!, "VALIDATION_ERROR");
		}

		const userId = req.user!.id;
		const ticket = await fetchOrganizerTicketByCode(parsed.data.ticketCode, userId);
		if (!ticket) {
			throw new AppError(404, STATUS_CODES[404]!, "NOT_FOUND");
		}
		if (ticket.status !== ticket_status.active) {
			throw new AppError(409, STATUS_CODES[409]!, "CONFLICT");
		}
		const eventDate = new Date(ticket.events.start_date);
		const startOfEventDay = new Date(
			eventDate.getFullYear(),
			eventDate.getMonth(),
			eventDate.getDate(),
		);
		if (ticket.events.event_status !== "published" || new Date() < startOfEventDay) {
			throw new AppError(400, STATUS_CODES[400]!, "VALIDATION_ERROR");
		}

		const checkedInTicket = await updateTicketById(
			ticket.id,
			ticket.user_id,
			ticket_status.used,
		);
		return res
			.status(200)
			.json({ status: "success", message: STATUS_CODES[200], data: checkedInTicket });
	} catch (err) {
		return sendError(res, err, "Error checking in organizer ticket");
	}
};

export { getUserTickets, createUserTicket, getOrgAllTickets, cancelUserTicket, checkinTicket };
