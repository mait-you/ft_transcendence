import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import { Avatar, Button } from "@/components/ui";
import type { FriendUser } from "@/types";

export interface DiscoverUserRowProps {
	user: FriendUser;
	children: ReactNode;
	onSelect?: () => void;
}

export const DiscoverUserRow = ({ user, children, onSelect }: DiscoverUserRowProps) => {
	const navigate = useNavigate();

	const handleOpenProfile = () => {
		onSelect?.();
		navigate(`/profile/${user.id}`);
	};

	return (
		<div className="flex items-center justify-between gap-3 rounded-xl border-thin bg-surface-raised shadow-raised p-2">
			<Button
				fullWidth
				variant="ghost"
				aria-label={user.display_name}
				onClick={handleOpenProfile}
				className="min-w-0 flex-1 justify-start gap-x-3 px-0 text-start"
			>
				<Avatar
					size="sm"
					variant="tertiary"
					name={user.username || user.id}
					alt={user.display_name}
					src={user.avatar_url ?? undefined}
					outline={Boolean(user.avatar_url)}
				/>
				<span className="flex min-w-0 flex-col">
					<span className="truncate font-semibold text-default">{user.display_name}</span>
					{user.username && (
						<span className="truncate text-xs text-secondary">@{user.username}</span>
					)}
				</span>
			</Button>

			{children}
		</div>
	);
};

export default DiscoverUserRow;
