import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import { Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import { CreateEventForm } from "@/components/events/CreateEventForm";
import { EventPreview } from "@/components/events/EventPreview";
import { OrganizerTips } from "@/components/layout/dashboard/OrganizerTips";

export const CreateEvent = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();

	return (
		<div>
			<PageHeader
				badge={t("CreateEvent.workspaceBadge")}
				title={t("CreateEvent.title")}
				subtitle={t("CreateEvent.subtitle")}
				action={
					<Button
						variant="outline"
						size="md"
						onClick={() => navigate(ROUTES.DASHBOARD_MY_EVENTS)}
					>
						<LuArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
						{t("CreateEvent.backToEvents")}
					</Button>
				}
			/>
			<div className="flex gap-10">
				<CreateEventForm className="w-[70%]" />
				<div className="flex flex-1 flex-col">
					<EventPreview />
					<OrganizerTips />
				</div>
			</div>
		</div>
	);
};

export default CreateEvent;
