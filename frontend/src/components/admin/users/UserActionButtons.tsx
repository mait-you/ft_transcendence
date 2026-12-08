import { Button } from "@/components/ui";
import { useTranslation } from "react-i18next";
import type { AdminUserView } from "@/types";

export interface UserActionButtonsProps {
	user: AdminUserView;
	isCurrent?: boolean;
	onViewUser?: (user: AdminUserView) => void;
	onChangeRole?: (user: AdminUserView) => void;
	onToggleStatus?: (user: AdminUserView) => void;
	onDeleteUser?: (user: AdminUserView) => void;
}

export const UserActionButtons = ({
	user,
	isCurrent,
	onViewUser,
	onChangeRole,
	onToggleStatus,
	onDeleteUser,
}: UserActionButtonsProps) => {
	const { t } = useTranslation();
	const isProtected = Boolean(isCurrent || user.user_role === "ADMIN");

	return (
		<div className="flex flex-wrap items-center gap-2">
			<Button variant="secondary" size="sm" onClick={() => onViewUser?.(user)}>
				{t("AdminUsers.actions.view")}
			</Button>

			{isProtected ? (
				<Button
					variant="secondary"
					size="sm"
					isDisabled
					className="opacity-50 cursor-not-allowed"
				>
					{t("AdminUsers.actions.protected")}
				</Button>
			) : (
				<>
					<Button variant="secondary" size="sm" onClick={() => onChangeRole?.(user)}>
						{t("AdminUsers.actions.changeRole")}
					</Button>
					<Button
						variant={user.is_active ? "danger-soft" : "primary"}
						size="sm"
						onClick={() => onToggleStatus?.(user)}
					>
						{user.is_active
							? t("AdminUsers.actions.deactivate")
							: t("AdminUsers.actions.activate")}
					</Button>
					<Button variant="danger" size="sm" onClick={() => onDeleteUser?.(user)}>
						{t("AdminUsers.actions.delete")}
					</Button>
				</>
			)}
		</div>
	);
};

export default UserActionButtons;
