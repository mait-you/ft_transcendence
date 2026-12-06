import { useState } from "react";
import { AlertDialog, toast } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { Alert, Button, ResultsState } from "@/components/ui";
import { OrganizerApplicationForm } from "@/components/organizer/OrganizerApplicationForm";
import { OrganizerApplicationStatus } from "@/components/organizer/OrganizerApplicationStatus";
import { OrganizerIntro } from "@/components/organizer/OrganizerIntro";
import { useOrganizerApplication } from "@/hooks/user/useOrganizerApplication";
import { withdrawOrganizerApplication } from "@/services/organizerApplicationService";
import { getApiErrorMessage } from "@/utils/apiError";

export const BecomeOrganizer = () => {
	const { t } = useTranslation();
	const {
		data: application,
		isPending,
		error: loadError,
		refetch,
		setApplication,
	} = useOrganizerApplication();
	const [withdrawError, setWithdrawError] = useState<string | null>(null);
	const [showWithdrawConfirmation, setShowWithdrawConfirmation] = useState(false);
	const [isWithdrawing, setIsWithdrawing] = useState(false);

	const handleWithdraw = async () => {
		if (application?.status !== "pending" || isWithdrawing) {
			return;
		}
		setIsWithdrawing(true);
		setWithdrawError(null);
		try {
			await withdrawOrganizerApplication(application.id);
			await setApplication(null);
			toast.success(t("BecomeOrganizer.withdrawSuccess"));
		} catch (err) {
			setWithdrawError(getApiErrorMessage(err, t("BecomeOrganizer.withdrawError")));
		} finally {
			setIsWithdrawing(false);
			setShowWithdrawConfirmation(false);
		}
	};

	const canSubmitNew = !application || application.status === "rejected";

	return (
		<section className="m-auto w-full max-w-page px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
			<div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
				<OrganizerIntro />

				<div className="flex min-w-0 flex-col gap-4 sm:gap-6 lg:col-span-3">
					{withdrawError && (
						<Alert variant="danger" onClose={() => setWithdrawError(null)}>
							{withdrawError}
						</Alert>
					)}

					<ResultsState
						loading={isPending}
						error={
							loadError && application === undefined ? { message: loadError } : null
						}
						isEmpty={false}
						skeletonClassName="h-60 w-full max-w-none"
						onRetry={refetch}
					>
						{application && (
							<OrganizerApplicationStatus
								application={application}
								isWithdrawing={isWithdrawing}
								onWithdraw={() => setShowWithdrawConfirmation(true)}
							/>
						)}

						{canSubmitNew && (
							<OrganizerApplicationForm
								onSubmitted={(submitted) => void setApplication(submitted)}
							/>
						)}
					</ResultsState>
				</div>
			</div>

			<AlertDialog
				isOpen={showWithdrawConfirmation}
				onOpenChange={(isOpen) => {
					if (!isWithdrawing) {
						setShowWithdrawConfirmation(isOpen);
					}
				}}
			>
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
									onPress={() => setShowWithdrawConfirmation(false)}
								>
									{t("BecomeOrganizer.withdrawCancel")}
								</Button>
								<Button
									variant="danger"
									size="sm"
									isPending={isWithdrawing}
									onPress={() => void handleWithdraw()}
								>
									{t("BecomeOrganizer.withdraw")}
								</Button>
							</AlertDialog.Footer>
						</AlertDialog.Dialog>
					</AlertDialog.Container>
				</AlertDialog.Backdrop>
			</AlertDialog>
		</section>
	);
};

export default BecomeOrganizer;
