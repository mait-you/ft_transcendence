import { useState } from "react";
import { toast } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { Alert, ResultsState } from "@/components/ui";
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

	const handleWithdraw = async () => {
		if (application?.status !== "pending") {
			return;
		}
		setWithdrawError(null);
		try {
			await withdrawOrganizerApplication(application.id);
			await setApplication(null);
			toast.success(t("BecomeOrganizer.withdrawSuccess"));
		} catch (err) {
			setWithdrawError(getApiErrorMessage(err, t("BecomeOrganizer.withdrawError")));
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
								onWithdraw={handleWithdraw}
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
		</section>
	);
};

export default BecomeOrganizer;
