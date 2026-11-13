import { useState } from "react";
import { Popover, Separator } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuLogOut, LuPlus } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import { LanguageSwitcher } from "@/components/settings/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/settings/ThemeSwitcher";
import { Avatar, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import type { MeUser } from "@/types";

interface ProfileMenuProps {
	user: MeUser;
}

export const ProfileMenu = ({ user }: ProfileMenuProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { logout } = useAuth();

	const profileLabel = t("navigation.profile");
	const canCreateEvent = user.user_role === "ADMIN" || user.user_role === "ORGANIZER";

	const avatar = (
		<Avatar
			variant="tertiary"
			size="sm"
			name={user.display_name}
			src={user.avatar_url ?? undefined}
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

			<Popover.Content placement="bottom end" className="rounded-lg bg-surface-sunken">
				<Popover.Dialog aria-label={profileLabel} className="grid gap-3 p-3">
					<Button variant="ghost-soft" onClick={handleProfileClick} className="py-7">
						{avatar}
						<span className="flex flex-col text-start p-2">
							<span>{user.display_name}</span>
							<span className="text-sm text-secondary">{user.email}</span>
						</span>
					</Button>

					<Separator variant="secondary" />

					{canCreateEvent && (
						<Button variant="ghost-soft" className="w-full justify-between" isDisabled>
							{t("navigation.createEvent")}
							<LuPlus className="size-3.5" />
						</Button>
					)}

					<LanguageSwitcher />
					<ThemeSwitcher />

					<Button
						variant="danger-soft"
						className="w-full justify-between"
						onClick={() => void handleLogout()}
					>
						{t("navigation.logout")}
						<LuLogOut className="size-3.5" />
					</Button>
				</Popover.Dialog>
			</Popover.Content>
		</Popover>
	);
};
