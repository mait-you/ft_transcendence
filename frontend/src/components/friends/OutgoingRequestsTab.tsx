import { useTranslation } from "react-i18next";

import { Avatar, Button, ResultsState } from "@/components/ui";
import type { OutgoingFriendRequest } from "@/types";

export interface OutgoingRequestsTabProps {
	outgoingRequests: OutgoingFriendRequest[];
	loading: boolean;
	isSaving: boolean;
	cancelRequest: (id: string) => Promise<boolean>;
}

export const OutgoingRequestsTab = ({
	outgoingRequests,
	loading,
	isSaving,
	cancelRequest,
}: OutgoingRequestsTabProps) => {
	const { t } = useTranslation();

	return (
		<ResultsState
			loading={loading}
			isEmpty={outgoingRequests.length === 0}
			emptyMessage={t("Friends.empty.outgoing", {
				defaultValue: "No sent friend requests.",
			})}
			layout="list"
			skeletonClassName="h-16 w-full"
		>
			<div className="flex flex-col gap-3">
				{outgoingRequests.map(({ id, receiver }) => (
					<div
						key={id}
						className="flex items-center justify-between gap-4 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-raised"
					>
						<div className="flex min-w-0 items-center gap-3">
							<Avatar
								size="sm"
								variant="tertiary"
								name={receiver.id}
								alt={receiver.display_name}
								src={receiver.avatar_url ?? undefined}
							/>
							<span className="truncate font-semibold text-default">
								{receiver.display_name}
							</span>
						</div>

						<Button
							size="sm"
							variant="secondary"
							isDisabled={isSaving}
							onClick={() => void cancelRequest(id)}
						>
							{t("Friends.actions.cancel", { defaultValue: "Cancel" })}
						</Button>
					</div>
				))}
			</div>
		</ResultsState>
	);
};

export default OutgoingRequestsTab;
