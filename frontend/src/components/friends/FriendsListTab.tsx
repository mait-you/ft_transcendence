import { useTranslation } from "react-i18next";

import { Button, ResultsState } from "@/components/ui";
import type { FriendItem } from "@/types";

import { DiscoverUserRow } from "./DiscoverUserRow";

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
					<DiscoverUserRow
						key={id}
						user={friend}
						actions={
							<Button
								size="sm"
								variant="danger-soft"
								isDisabled={isSaving}
								onClick={() => void unfriend(id)}
							>
								{t("Friends.actions.unfriend", { defaultValue: "Unfriend" })}
							</Button>
						}
					/>
				))}
			</div>
		</ResultsState>
	);
};

export default FriendsListTab;
