import { useTranslation } from "react-i18next";

import { Avatar, Button, ResultsState } from "@/components/ui";
import type { FriendItem } from "@/types";

export interface FriendsListTabProps {
	friends: FriendItem[];
	loading: boolean;
	isSaving: boolean;
	unfriend: (id: string) => Promise<boolean>;
}

export const FriendsListTab = ({ friends, loading, isSaving, unfriend }: FriendsListTabProps) => {
	const { t } = useTranslation();

	return (
		<ResultsState
			loading={loading}
			isEmpty={friends.length === 0}
			emptyMessage={t("Friends.empty.friends", {
				defaultValue: "You don't have any friends yet.",
			})}
			layout="list"
			skeletonClassName="h-16 w-full"
		>
			<div className="flex flex-col gap-3">
				{friends.map(({ id, friend }) => (
					<div
						key={id}
						className="flex items-center justify-between gap-4 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-raised"
					>
						<div className="flex min-w-0 items-center gap-3">
							<Avatar
								size="sm"
								variant="tertiary"
								name={friend.id}
								alt={friend.display_name}
								src={friend.avatar_url ?? undefined}
							/>
							<span className="truncate font-semibold text-default">
								{friend.display_name}
							</span>
						</div>

						<Button
							size="sm"
							variant="danger-soft"
							isDisabled={isSaving}
							onClick={() => void unfriend(id)}
						>
							{t("Friends.actions.unfriend", { defaultValue: "Unfriend" })}
						</Button>
					</div>
				))}
			</div>
		</ResultsState>
	);
};

export default FriendsListTab;
