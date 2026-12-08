import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { useTranslation } from "react-i18next";

import { fetchCheckoutTicket } from "@/services/checkoutService";
import type { PurchasedTicket } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export const useCheckoutTicket = (
	checkoutSessionId: string | undefined,
	isAuthenticated: boolean,
) => {
	const { t } = useTranslation();
	const [attempt, setAttempt] = useState(0);
	const [result, setResult] = useState<{
		sessionId: string;
		ticket?: PurchasedTicket;
		pending?: boolean;
		failure?: { cause: unknown };
	} | null>(null);

	useEffect(() => {
		if (!checkoutSessionId || !isAuthenticated) {
			return;
		}

		let ignore = false;
		const loadTicket = async (sessionId: string) => {
			try {
				const ticket = await fetchCheckoutTicket(sessionId);
				if (!ignore) {
					setResult({ sessionId, ticket });
				}
			} catch (error: unknown) {
				if (ignore) {
					return;
				}
				if (isAxiosError(error) && error.response?.status === 402) {
					setResult({ sessionId, pending: true });
					return;
				}
				setResult({ sessionId, failure: { cause: error } });
			}
		};
		void loadTicket(checkoutSessionId);

		return () => {
			ignore = true;
		};
	}, [checkoutSessionId, isAuthenticated, attempt]);

	const activeResult = isAuthenticated && result?.sessionId === checkoutSessionId ? result : null;

	return {
		ticket: activeResult?.ticket ?? null,
		loading: Boolean(checkoutSessionId && isAuthenticated && !activeResult),
		refetch: () => {
			setResult(null);
			setAttempt((previous) => previous + 1);
		},
		pending: activeResult?.pending ?? false,
		error: activeResult?.failure
			? t(getApiErrorMessage(activeResult.failure.cause, "EventDetails.purchase.errorTitle"))
			: null,
	};
};
