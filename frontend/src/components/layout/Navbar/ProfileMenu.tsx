import { useState } from "react";
import { Popover, Separator } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuLogOut, LuPlus } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import { PreferenceControls } from "@/components/settings";
import { Avatar, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import type { MeUser } from "@/types";

interface ProfileMenuProps {
	user: MeUser;
}

export const ProfileMenu = ({ user }: ProfileMenuProps) => {
	const { t } = useTranslation();
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();
	const { logout } = useAuth();

	const profileLabel = t("ProfileMenu.profile");
	const canCreateEvent = user.user_role === "ADMIN" || user.user_role === "ORGANIZER";

	const avatar = (
		<Avatar
			animate="always"
			followCursor
			variant="tertiary"
			size="sm"
			name={user.username || user.id}
			alt={user.display_name}
			src={user.avatar_path ?? undefined}
			className="shrink-0"
		/>
	);

	const handleProfileClick = () => {
		setIsOpen(false);
		navigate(ROUTES.PROFILE);
	};

	const handleLogout = async () => {
		await logout();
		setIsOpen(false);
		navigate(ROUTES.LOGIN, { replace: true });
	};

	return (
		<Popover isOpen={isOpen} onOpenChange={setIsOpen}>
			<Button isIconOnly variant="ghost-soft" aria-label={profileLabel}>
				{avatar}
			</Button>

			<Popover.Content
				placement="bottom end"
				className="w-72 max-w-dvw rounded-lg bg-surface-sunken"
			>
				<Popover.Dialog aria-label={profileLabel} className="grid grid-cols-1 gap-3 p-3">
					<Button
						variant="ghost-soft"
						onClick={handleProfileClick}
						className="h-auto min-h-11 min-w-0 w-full justify-start gap-3 py-2 text-start whitespace-normal"
					>
						{avatar}
						<span className="flex min-w-0 flex-1 flex-col gap-1 wrap-anywhere">
							<span>
								<bdi>{user.display_name}</bdi>
							</span>
							<span className="text-sm text-secondary">
								<bdi dir="ltr">{user.email}</bdi>
							</span>
						</span>
					</Button>

					<Separator variant="secondary" />

					{canCreateEvent && (
						<Button variant="ghost-soft" className="w-full justify-between" isDisabled>
							{t("ProfileMenu.createEvent")}
							<LuPlus className="size-4" />
						</Button>
					)}

					<PreferenceControls />

					<Button
						variant="danger-soft"
						className="w-full justify-between"
						onClick={() => void handleLogout()}
					>
						{t("ProfileMenu.logout")}
						<LuLogOut className="size-4 rtl:-scale-x-100" />
					</Button>
				</Popover.Dialog>
			</Popover.Content>
		</Popover>
	);
};
