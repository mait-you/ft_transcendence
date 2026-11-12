import { Description, Dropdown, Label, Separator } from "@heroui/react";
import { LuLogOut, LuPlus } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { Avatar, Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";
import type { MeUser } from "@/types";

import { LanguageSwitcher } from "@/components/settings/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/settings/ThemeSwitcher";

interface ProfileMenuProps {
	user: MeUser;
}

export const ProfileMenu = ({ user }: ProfileMenuProps) => {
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

	const handleMenuAction = async (id: string) => {
		if (id === "profile") {
			navigate(ROUTES.PROFILE);
		}

		if (id === "logout") {
			await logout();
			navigate(ROUTES.LOGIN, { replace: true });
		}
	};

	return (
		<Dropdown className="bg-transparent">
			<Button variant="ghost-soft" isIconOnly aria-label={profileLabel}>
				{avatar}
			</Button>

			<Dropdown.Popover placement="bottom end" className="m-1.5 rounded-lg bg-surface-sunken">
				<Dropdown.Menu
					aria-label={profileLabel}
					className="bg-surface-sunken p-3"
					disabledKeys={["create-event"]}
					onAction={(id) => void handleMenuAction(String(id))}
				>
					<Dropdown.Item id="profile" textValue={profileLabel} className="rounded-lg">
						<div className="flex items-center gap-2">
							{avatar}
							<div className="flex flex-col text-start">
								<Label>{user.display_name}</Label>
								<Description>
									<bdi dir="ltr">{user.email}</bdi>
								</Description>
							</div>
						</div>
					</Dropdown.Item>

					<Separator variant="secondary" className="m-2" />

					{canCreateEvent && (
						<Dropdown.Item
							id="create-event"
							textValue={t("navigation.createEvent")}
							className="rounded-lg"
						>
							<div className="flex w-full items-center justify-between gap-2">
								<Label>{t("navigation.createEvent")}</Label>
								<LuPlus className="size-3.5 text-muted" />
							</div>
						</Dropdown.Item>
					)}

					<Dropdown.Item
						id="LanguageSwitcher"
						textValue={t("common.language")}
						className="rounded-lg"
					>
						<LanguageSwitcher />
					</Dropdown.Item>

					<Dropdown.Item
						id="ThemeSwitcher"
						textValue={t("theme.label")}
						className="rounded-lg"
					>
						<ThemeSwitcher />
					</Dropdown.Item>

					<Dropdown.Item
						id="logout"
						textValue={t("navigation.logout")}
						variant="danger"
						className="rounded-lg"
					>
						<div className="flex w-full items-center justify-between gap-2">
							<Label>{t("navigation.logout")}</Label>
							<LuLogOut className="size-3.5 text-danger" />
						</div>
					</Dropdown.Item>
				</Dropdown.Menu>
			</Dropdown.Popover>
		</Dropdown>
	);
};
