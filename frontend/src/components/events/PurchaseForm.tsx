import { useState } from "react";
import { FieldError, Form, Input, Label, TextField } from "@heroui/react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Alert, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth, useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";
import formatPrice from "@/utils/formatPrice";
import { bookFreeTicket, createCheckoutSession } from "@/services/checkoutService";
import { checkoutFormSchema } from "@/validations/checkoutValidation";
import { z } from "zod";

type FieldErrors = Partial<Record<"firstName" | "lastName" | "email" | "phoneNumber", string>>;

export const PurchaseForm = ({ event }: { event: Event }) => {
	const { t } = useTranslation();
	const { user, isAuthenticated } = useAuth();
	const { language } = useLanguage();
	const [initialName] = useState(() => {
		const parts = user?.display_name.trim().split(/\s+/) ?? [];
		return { firstName: parts.shift() ?? "", lastName: parts.join(" ") };
	});
	const [firstName, setFirstName] = useState(initialName.firstName);
	const [lastName, setLastName] = useState(initialName.lastName);
	const [email, setEmail] = useState(user?.email ?? "");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [clientRequestId] = useState(() => crypto.randomUUID());
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
	const [apiError, setApiError] = useState<string | null>(null);
	const [ticketCode, setTicketCode] = useState<string | null>(null);
	const [now] = useState(() => Date.now());
	const unavailable = !event.event_status || event.event_status !== "published";
	const alreadyStarted = new Date(event.start_date).getTime() <= now;
	const soldOut = event.remaining_tickets === 0;

	const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();
		setApiError(null);
		setFieldErrors({});
		const validation = checkoutFormSchema.safeParse({
			firstName,
			lastName,
			email,
			phoneNumber,
		});
		if (!validation.success) {
			const errors = z.flattenError(validation.error).fieldErrors;
			setFieldErrors({
				firstName: errors.firstName?.[0],
				lastName: errors.lastName?.[0],
				email: errors.email?.[0],
				phoneNumber: errors.phoneNumber?.[0],
			});
			return;
		}
		setIsSubmitting(true);
		try {
			const payload = {
				...validation.data,
				phoneNumber: validation.data.phoneNumber || undefined,
			};
			if (Number(event.price) === 0) {
				const ticket = await bookFreeTicket({ ...payload, eventId: event.id });
				setTicketCode(ticket.ticket_code);
			} else {
				const session = await createCheckoutSession({
					...payload,
					eventId: event.id,
					clientRequestId,
				});
				window.location.assign(session.url);
			}
		} catch (error) {
			setApiError(
				axios.isAxiosError(error) &&
					(error.response?.status === 400 || error.response?.status === 409)
					? getApiErrorMessage(error, t("EventDetails.purchase.errorTitle"))
					: axios.isAxiosError(error) && error.response?.status === 402
						? t("EventDetails.purchase.pendingBody")
						: getApiErrorMessage(error, t("EventDetails.purchase.errorTitle")),
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className="rounded-lg border-thin border-default bg-surface-raised p-6">
			<div className="flex items-center justify-between gap-4">
				<h2 className="text-xl font-semibold text-primary">
					{t("EventDetails.purchase.title")}
				</h2>
				<span className="font-semibold text-primary">
					{formatPrice(event.price, language)}
				</span>
			</div>
			{!isAuthenticated ? (
				<p className="mt-5 text-secondary">
					<Link className="text-primary underline" to={ROUTES.LOGIN}>
						{t("EventDetails.purchase.loginRequired")}
					</Link>
				</p>
			) : (
				<>
					{unavailable && (
						<p className="mt-4 text-sm text-secondary">
							{t("EventDetails.purchase.notAvailable")}
						</p>
					)}
					{alreadyStarted && (
						<p className="mt-4 text-sm text-secondary">
							{t("EventDetails.purchase.alreadyStarted")}
						</p>
					)}
					{soldOut && (
						<p className="mt-4 text-sm text-secondary">
							{t("EventDetails.purchase.soldOut")}
						</p>
					)}
					{ticketCode && (
						<Alert
							className="mt-4"
							variant="success"
							title={t("EventDetails.purchase.successTitle")}
						>
							{t("EventDetails.purchase.successBody", { code: ticketCode })}
						</Alert>
					)}
					{apiError && (
						<Alert
							className="mt-4"
							variant="danger"
							title={t("EventDetails.purchase.errorTitle")}
						>
							{apiError}
						</Alert>
					)}
					<Form
						className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
						onSubmit={handleSubmit}
					>
						{(["firstName", "lastName", "email", "phoneNumber"] as const).map(
							(field) => {
								const label =
									field === "firstName"
										? "firstName"
										: field === "lastName"
											? "lastName"
											: field === "phoneNumber"
												? "phone"
												: "email";
								const value =
									field === "firstName"
										? firstName
										: field === "lastName"
											? lastName
											: field === "email"
												? email
												: phoneNumber;
								const change =
									field === "firstName"
										? setFirstName
										: field === "lastName"
											? setLastName
											: field === "email"
												? setEmail
												: setPhoneNumber;
								return (
									<TextField
										key={field}
										isInvalid={!!fieldErrors[field]}
										isRequired={field !== "phoneNumber"}
									>
										<Label className="text-sm font-medium text-primary">
											{t(`EventDetails.purchase.${label}`)}
										</Label>
										<Input
											name={field}
											type={
												field === "email"
													? "email"
													: field === "phoneNumber"
														? "tel"
														: "text"
											}
											value={value}
											onChange={(e) => change(e.target.value)}
											className="h-11 border border-default"
										/>
										<FieldError>{fieldErrors[field]}</FieldError>
										{field === "phoneNumber" && (
											<span className="text-xs text-secondary">
												{t("EventDetails.purchase.phoneHint")}
											</span>
										)}
									</TextField>
								);
							},
						)}
						<Button
							type="submit"
							size="lg"
							isPending={isSubmitting}
							isDisabled={
								unavailable ||
								alreadyStarted ||
								soldOut ||
								isSubmitting ||
								!!ticketCode
							}
							className="sm:col-span-2"
						>
							{isSubmitting
								? t("EventDetails.purchase.submitting")
								: Number(event.price) === 0
									? t("EventDetails.purchase.book")
									: t("EventDetails.purchase.pay", {
											price: formatPrice(event.price, language),
										})}
						</Button>
					</Form>
				</>
			)}
		</section>
	);
};

export default PurchaseForm;
