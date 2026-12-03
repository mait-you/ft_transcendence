import { useState } from "react";
import { toast } from "@heroui/react";

import i18n from "@/i18n";
import { submitOrganizerApplication } from "@/services/organizerApplicationService";
import type { OrganizerApplication } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export const useSubmitOrganizerApplication = () => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState<string | null>(null);

	const clearSubmitError = () => setSubmitError(null);

	const submitApplication = async (
		reason: string,
		file: File,
	): Promise<OrganizerApplication | null> => {
		setIsSubmitting(true);
		setSubmitError(null);

		try {
			const application = await submitOrganizerApplication(reason, file);
			toast.success(i18n.t("BecomeOrganizer.successTitle"));
			return application;
		} catch (err) {
			setSubmitError(getApiErrorMessage(err, i18n.t("BecomeOrganizer.submitError")));
			return null;
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		isSubmitting,
		submitError,
		clearSubmitError,
		submitApplication,
	};
};

export default useSubmitOrganizerApplication;
