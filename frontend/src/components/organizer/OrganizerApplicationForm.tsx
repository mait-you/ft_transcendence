import { useState, type SyntheticEvent } from "react";
import { Accordion, FieldError, Form, Label, TextArea, TextField } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuInfo, LuSend } from "react-icons/lu";
import { z } from "zod";

import { Alert, Button, ProgressBar } from "@/components/ui";
import { useSubmitOrganizerApplication } from "@/hooks";
import type { OrganizerApplication } from "@/types";
import { getOrganizerApplicationSchema } from "@/validations/organizerApplicationValidation";

import { PdfUploadField } from "./PdfUploadField";

type FormErrors = {
	reason?: string;
	document?: string;
};

type OrganizerApplicationFormProps = {
	onSubmitted: (application: OrganizerApplication) => void;
};

export const OrganizerApplicationForm = ({ onSubmitted }: OrganizerApplicationFormProps) => {
	const { t } = useTranslation();
	const [reason, setReason] = useState("");
	const [pdfFile, setPdfFile] = useState<File | null>(null);
	const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
	const { isSubmitting, uploadProgress, submitError, clearSubmitError, submitApplication } =
		useSubmitOrganizerApplication();

	const pdfChecklist = [
		t("BecomeOrganizer.pdfGuideItemIdentity"),
		t("BecomeOrganizer.pdfGuideItemActivity"),
		t("BecomeOrganizer.pdfGuideItemExperience"),
	];

	const handleSelectFile = (file: File) => {
		setPdfFile(file);
		setFieldErrors((prev) => ({ ...prev, document: undefined }));
	};

	const handleRemoveFile = () => {
		setPdfFile(null);
	};

	const handleValidationError = (message: string) => {
		setFieldErrors((prev) => ({ ...prev, document: message }));
	};

	const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
		event.preventDefault();
		clearSubmitError();

		const validation = getOrganizerApplicationSchema(t).safeParse({ reason });
		const errors: FormErrors = {};
		if (!validation.success) {
			errors.reason = z.flattenError(validation.error).fieldErrors.reason?.[0];
		}
		if (!pdfFile) {
			errors.document = t("BecomeOrganizer.documentRequired");
		}

		if (!validation.success || !pdfFile) {
			setFieldErrors(errors);
			return;
		}

		setFieldErrors({});
		const application = await submitApplication(validation.data.reason, pdfFile);
		if (application) {
			setReason("");
			setPdfFile(null);
			onSubmitted(application);
		}
	};

	return (
		<Form
			validationBehavior="aria"
			onSubmit={(event) => void handleSubmit(event)}
			className="flex flex-col gap-4 rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:gap-6 sm:p-6"
		>
			<h2 className="w-full border-b-thin border-secondary pb-4 font-display text-xl font-semibold text-default">
				{t("BecomeOrganizer.formTitle")}
			</h2>

			{submitError && (
				<Alert variant="danger" onClose={clearSubmitError}>
					{submitError}
				</Alert>
			)}

			<TextField
				isRequired
				isDisabled={isSubmitting}
				isInvalid={Boolean(fieldErrors.reason)}
				className="w-full"
			>
				<Label>{t("BecomeOrganizer.reasonLabel")}</Label>
				<TextArea
					name="reason"
					rows={5}
					maxLength={1000}
					value={reason}
					onChange={(event) => {
						setReason(event.target.value);
						if (fieldErrors.reason) {
							setFieldErrors((prev) => ({ ...prev, reason: undefined }));
						}
					}}
					variant="secondary"
					placeholder={t("BecomeOrganizer.reasonPlaceholder")}
					className="max-h-40 overflow-y-auto border-thin border-default"
				/>
				<FieldError>{fieldErrors.reason}</FieldError>
			</TextField>

			<div className="flex w-full flex-col gap-3">
				<Accordion className="rounded-xl border border-default bg-surface px-4">
					<Accordion.Item id="pdf-requirements">
						<Accordion.Heading>
							<Accordion.Trigger className="flex w-full items-center justify-between gap-3 py-3 text-start text-sm font-medium text-default transition-colors hover:text-primary focus:outline-none">
								<span className="flex items-center gap-2">
									<LuInfo className="size-4 shrink-0 text-primary" />
									{t("BecomeOrganizer.pdfGuideTitle")}
								</span>
								<Accordion.Indicator className="size-4 shrink-0 text-secondary transition-transform duration-200 group-data-expanded:rotate-180" />
							</Accordion.Trigger>
						</Accordion.Heading>
						<Accordion.Panel>
							<Accordion.Body className="pb-4 text-xs leading-relaxed text-secondary">
								<p className="mb-2">{t("BecomeOrganizer.pdfGuideIntro")}</p>
								<ul className="list-disc space-y-1 ps-5">
									{pdfChecklist.map((item, index) => (
										<li key={index}>{item}</li>
									))}
								</ul>
							</Accordion.Body>
						</Accordion.Panel>
					</Accordion.Item>
				</Accordion>

				<PdfUploadField
					file={pdfFile}
					error={fieldErrors.document}
					onSelectFile={handleSelectFile}
					onRemoveFile={handleRemoveFile}
					onValidationError={handleValidationError}
				/>
			</div>

			<ProgressBar value={uploadProgress} label={t("BecomeOrganizer.uploading")} />

			<div className="flex w-full flex-col gap-3 border-t-thin border-secondary pt-4 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-xs text-tertiary">{t("BecomeOrganizer.privacyNote")}</p>

				<Button type="submit" isPending={isSubmitting} isDisabled={isSubmitting}>
					{t("BecomeOrganizer.submit")}
					<LuSend className="size-4 rtl:-scale-x-100" aria-hidden="true" />
				</Button>
			</div>
		</Form>
	);
};

export default OrganizerApplicationForm;
