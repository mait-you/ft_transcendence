import { useState } from "react";
import { AlertDialog } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuExternalLink, LuFileText, LuTrash2 } from "react-icons/lu";

import { Alert, Button, Chip } from "@/components/ui";
import { useLanguage } from "@/hooks";
import { fetchPrivateFileBlob } from "@/services/fileService";
import type { OrganizerApplication, OrganizerApplicationStatusType } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";
import { formatDate } from "@/utils/formatDate";

type OrganizerApplicationStatusProps = {
	application: OrganizerApplication;
	onWithdraw: () => Promise<void>;
};

const STATUS_CHIP_COLOR: Record<OrganizerApplicationStatusType, "warning" | "success" | "danger"> =
	{
		pending: "warning",
		approved: "success",
		rejected: "danger",
	};

export const OrganizerApplicationStatus = ({
	application,
	onWithdraw,
}: OrganizerApplicationStatusProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const [isOpeningPdf, setIsOpeningPdf] = useState(false);
	const [pdfError, setPdfError] = useState<string | null>(null);
	const [showWithdrawConfirmation, setShowWithdrawConfirmation] = useState(false);
	const [isWithdrawing, setIsWithdrawing] = useState(false);

	const submittedDate = formatDate(application.submitted_at, language);
	const formattedDate = `${submittedDate.day} ${submittedDate.month} ${submittedDate.year}, ${submittedDate.time}`;

	const handleOpenPdf = async () => {
		setIsOpeningPdf(true);
		setPdfError(null);
		try {
			const blob = await fetchPrivateFileBlob(application.document_path);
			const objectUrl = URL.createObjectURL(blob);
			window.open(objectUrl, "_blank", "noopener,noreferrer");
			window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
		} catch (err) {
			setPdfError(getApiErrorMessage(err, "BecomeOrganizer.openPdfError"));
		} finally {
			setIsOpeningPdf(false);
		}
	};

	const handleWithdraw = async () => {
		if (isWithdrawing) {
			return;
		}

		setIsWithdrawing(true);
		try {
			await onWithdraw();
		} finally {
			setIsWithdrawing(false);
			setShowWithdrawConfirmation(false);
		}
	};

	return (
		<div className="flex flex-col gap-4 rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:gap-6 sm:p-6">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b-thin border-secondary pb-4">
				<div>
					<h2 className="font-display text-xl font-semibold text-default">
						{t("BecomeOrganizer.statusCardTitle")}
					</h2>
					<p className="text-xs text-secondary">
						{t("BecomeOrganizer.submittedOn", { date: formattedDate })}
					</p>
				</div>

				<Chip color={STATUS_CHIP_COLOR[application.status]} variant="soft" size="sm">
					{t(`BecomeOrganizer.status.${application.status}`)}
				</Chip>
			</div>

			{pdfError && (
				<Alert variant="danger" onClose={() => setPdfError(null)}>
					{t(pdfError)}
				</Alert>
			)}

			<div className="flex flex-col gap-1.5">
				<p className="text-xs font-medium uppercase tracking-wide text-secondary">
					{t("BecomeOrganizer.reasonLabel")}
				</p>
				<p className="wrap-anywhere whitespace-pre-wrap rounded-lg border-thin border-default bg-surface p-3 text-sm text-default">
					{application.reason}
				</p>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-3 border-t-thin border-secondary pt-4">
				<Button
					type="button"
					variant="secondary"
					size="sm"
					isPending={isOpeningPdf}
					isDisabled={isOpeningPdf || isWithdrawing}
					onClick={() => void handleOpenPdf()}
				>
					<LuFileText className="size-4" />
					{t("BecomeOrganizer.openSubmittedPdf")}
					<LuExternalLink className="size-4" />
				</Button>

				{application.status === "pending" && (
					<AlertDialog
						isOpen={showWithdrawConfirmation}
						onOpenChange={(isOpen) => {
							if (!isWithdrawing) {
								setShowWithdrawConfirmation(isOpen);
							}
						}}
					>
						<Button
							type="button"
							variant="danger-soft"
							size="sm"
							isPending={isWithdrawing}
							isDisabled={isWithdrawing || isOpeningPdf}
						>
							<LuTrash2 className="size-4" />
							{t("BecomeOrganizer.withdraw")}
						</Button>
						<AlertDialog.Backdrop>
							<AlertDialog.Container size="sm" placement="center">
								<AlertDialog.Dialog className="rounded-xl border-thin border-default bg-surface-overlay p-6 shadow-raised">
									<AlertDialog.Header>
										<AlertDialog.Icon status="danger" />
										<AlertDialog.Heading className="font-display text-lg font-bold text-default">
											{t("BecomeOrganizer.withdrawConfirmTitle")}
										</AlertDialog.Heading>
									</AlertDialog.Header>
									<AlertDialog.Body>
										<p className="text-sm text-secondary">
											{t("BecomeOrganizer.withdrawConfirmDescription")}
										</p>
									</AlertDialog.Body>
									<AlertDialog.Footer className="flex flex-wrap justify-end gap-3">
										<Button
											variant="secondary"
											size="sm"
											isDisabled={isWithdrawing}
											onClick={() => setShowWithdrawConfirmation(false)}
										>
											{t("BecomeOrganizer.withdrawCancel")}
										</Button>
										<Button
											variant="danger"
											size="sm"
											isPending={isWithdrawing}
											onClick={() => void handleWithdraw()}
										>
											{t("BecomeOrganizer.withdraw")}
										</Button>
									</AlertDialog.Footer>
								</AlertDialog.Dialog>
							</AlertDialog.Container>
						</AlertDialog.Backdrop>
					</AlertDialog>
				)}
			</div>
		</div>
	);
};

export default OrganizerApplicationStatus;
