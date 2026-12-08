import { useState } from "react";
import { toast } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { submitOrganizerApplication } from "@/services/organizerApplicationService";
import type { OrganizerApplication } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export const useSubmitOrganizerApplication = () => {
	const { t } = useTranslation();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [uploadProgress, setUploadProgress] = useState<number | null>(null);
	const [submitErrorKey, setSubmitErrorKey] = useState<string | null>(null);

	const clearSubmitError = () => setSubmitErrorKey(null);

	const submitApplication = async (
		reason: string,
		file: File,
	): Promise<OrganizerApplication | null> => {
		setIsSubmitting(true);
		setUploadProgress(0);
		setSubmitErrorKey(null);

		try {
			const application = await submitOrganizerApplication(reason, file, setUploadProgress);
			toast.success(t("BecomeOrganizer.successTitle"));
			return application;
		} catch (err) {
			setSubmitErrorKey(getApiErrorMessage(err, "BecomeOrganizer.submitError"));
			return null;
		} finally {
			setIsSubmitting(false);
			setUploadProgress(null);
		}
	};

	const submitError = submitErrorKey ? t(submitErrorKey) : null;

	return {
		isSubmitting,
		uploadProgress,
		submitError,
		clearSubmitError,
		submitApplication,
	};
};

export default useSubmitOrganizerApplication;
