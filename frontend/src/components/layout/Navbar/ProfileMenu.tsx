import { Dropdown, Label, Description, Separator } from "@heroui/react";
import { LuLogOut, LuPlus, LuSettings } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { Avatar, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import type { MeUser } from "@/types";

interface ProfileMenuProps {
	user: MeUser;
}

export const ProfileMenu = ({ user }: ProfileMenuProps) => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { logout } = useAuth();

	const canCreateEvent = user.user_role === "ADMIN" || user.user_role === "ORGANIZER";
	const avatarSrc = user.avatar_url ?? undefined;
	const profileLabel = t("navigation.profile");

	const handleMenuAction = async (id: string) => {
		if (id === "profile") {
			navigate(ROUTES.PROFILE);
		}

		if (id === "logout") {
			await logout();
			navigate(ROUTES.LOGIN, { replace: true });
		}
	};

	const avatar = <Avatar variant="tertiary" size="sm" name={user.display_name} src={avatarSrc} />;

	return (
		<Dropdown className=" bg-transparent">
			<Button variant="ghost-soft" isIconOnly aria-label={profileLabel}>
				{avatar}
			</Button>

			<Dropdown.Popover
				placement="bottom end"
				className="rounded-lg  bg-surface-sunken  m-1.5 "
			>
				<Dropdown.Menu
					className="p-3 bg-surface-sunken"
					disabledKeys={["settings", "create-event"]}
					onAction={(id) => void handleMenuAction(String(id))}
				>
					<Dropdown.Item id="profile" textValue={profileLabel} className="rounded-lg">
						<div className="flex items-center gap-2">
							{avatar}
							<div className="flex flex-col">
								<Label>{user.display_name}</Label>
								<Description>{user.email}</Description>
							</div>
						</div>
					</Dropdown.Item>
					<Separator variant="secondary" className="m-2" />

					{canCreateEvent && (
						<Dropdown.Item
							id="create-event"
							textValue="Create Event"
							className="rounded-lg"
						>
							<div className="flex w-full items-center justify-between gap-2">
								<Label>Create Event</Label>
								<LuPlus className="size-3.5 text-muted" />
							</div>
						</Dropdown.Item>
					)}

					<Dropdown.Item id="settings" textValue="Settings" className="rounded-lg">
						<div className="flex w-full items-center justify-between gap-2">
							<Label>Settings</Label>
							<LuSettings className="size-3.5 text-muted" />
						</div>
					</Dropdown.Item>

					<Dropdown.Item
						id="logout"
						textValue="Log Out"
						variant="danger"
						className="rounded-lg"
					>
						<div className="flex w-full items-center justify-between gap-2">
							<Label>Log Out</Label>
							<LuLogOut className="size-3.5 text-danger" />
						</div>
					</Dropdown.Item>
				</Dropdown.Menu>
			</Dropdown.Popover>
		</Dropdown>
	);
};
