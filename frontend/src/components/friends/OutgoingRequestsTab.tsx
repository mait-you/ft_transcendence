import { useTranslation } from "react-i18next";

import { Button, ResultsState } from "@/components/ui";
import type { OutgoingFriendRequest } from "@/types";

import { DiscoverUserRow } from "./DiscoverUserRow";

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
					<DiscoverUserRow
						key={id}
						user={receiver}
						actions={
							<Button
								size="sm"
								variant="secondary"
								isDisabled={isSaving}
								onClick={() => void cancelRequest(id)}
							>
								{t("Friends.actions.cancel", { defaultValue: "Cancel" })}
							</Button>
						}
					/>
				))}
			</div>
		</ResultsState>
	);
};

export default OutgoingRequestsTab;
