import { useTranslation } from "react-i18next";

import { Avatar, Button, ResultsState } from "@/components/ui";
import type { IncomingFriendRequest } from "@/types";

export interface IncomingRequestsTabProps {
	incomingRequests: IncomingFriendRequest[];
	loading: boolean;
	isSaving: boolean;
	acceptRequest: (id: string) => Promise<boolean>;
	rejectRequest: (id: string) => Promise<boolean>;
}

export const IncomingRequestsTab = ({
	incomingRequests,
	loading,
	isSaving,
	acceptRequest,
	rejectRequest,
}: IncomingRequestsTabProps) => {
	const { t } = useTranslation();

	return (
		<ResultsState
			loading={loading}
			isEmpty={incomingRequests.length === 0}
			emptyMessage={t("Friends.empty.incoming", {
				defaultValue: "No incoming friend requests.",
			})}
			layout="list"
			skeletonClassName="h-16 w-full"
		>
			<div className="flex flex-col gap-3">
				{incomingRequests.map(({ id, sender }) => (
					<div
						key={id}
						className="flex items-center justify-between gap-4 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-raised"
					>
						<div className="flex min-w-0 items-center gap-3">
							<Avatar
								size="sm"
								variant="tertiary"
								name={sender.id}
								alt={sender.display_name}
								src={sender.avatar_url ?? undefined}
							/>
							<span className="truncate font-semibold text-default">
								{sender.display_name}
							</span>
						</div>

						<div className="flex shrink-0 items-center gap-2">
							<Button
								size="sm"
								variant="primary"
								isDisabled={isSaving}
								onClick={() => void acceptRequest(id)}
							>
								{t("Friends.actions.accept", { defaultValue: "Accept" })}
							</Button>
							<Button
								size="sm"
								variant="danger-soft"
								isDisabled={isSaving}
								onClick={() => void rejectRequest(id)}
							>
								{t("Friends.actions.reject", { defaultValue: "Reject" })}
							</Button>
						</div>
					</div>
				))}
			</div>
		</ResultsState>
	);
};

export default IncomingRequestsTab;
