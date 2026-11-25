import type { ReactNode } from "react";

import { Avatar } from "@/components/ui";
import type { FriendUser } from "@/types";

export interface DiscoverUserRowProps {
	user: FriendUser;
	actions: ReactNode;
}

export const DiscoverUserRow = ({ user, actions }: DiscoverUserRowProps) => {
	return (
		<div className="flex items-center justify-between rounded-xl border-thin bg-surface-raised shadow-raised p-2">
			<div className="flex items-center gap-x-3">
				<Avatar
					size="sm"
					variant="tertiary"
					name={user.username || user.id}
					alt={user.display_name}
					src={user.avatar_url ?? undefined}
					outline={user.avatar_url ? true : false}
				/>
				<div className="flex flex-col">
					<span className="truncate font-semibold text-default">{user.display_name}</span>
					{user.username && (
						<span className="truncate text-xs text-secondary">@{user.username}</span>
					)}
				</div>
			</div>

			{actions}
		</div>
	);
};

export default DiscoverUserRow;
