import { Button } from "@/components/ui";
import { useTranslation } from "react-i18next";
import type { AdminUserView } from "@/types";

export interface UserActionButtonsProps {
	user: AdminUserView;
	isCurrent?: boolean;
	actionLoadingId?: string | null;
	onViewUser?: (user: AdminUserView) => void;
	onChangeRole?: (user: AdminUserView) => void;
	onToggleStatus?: (user: AdminUserView) => void;
}

export const UserActionButtons = ({
	user,
	isCurrent,
	actionLoadingId,
	onViewUser,
	onChangeRole,
	onToggleStatus,
}: UserActionButtonsProps) => {
	const { t } = useTranslation();
	const isLoading = actionLoadingId === user.id;

	return (
		<div className="flex items-center gap-2">
			<Button variant="secondary" size="sm" onClick={() => onViewUser?.(user)}>
				{t("AdminUsers.actions.view")}
			</Button>

			{isCurrent ? (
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
						isPending={isLoading}
						isDisabled={actionLoadingId !== null && !isLoading}
						onClick={() => onToggleStatus?.(user)}
					>
						{user.is_active
							? t("AdminUsers.actions.deactivate")
							: t("AdminUsers.actions.activate")}
					</Button>
				</>
			)}
		</div>
	);
};

export default UserActionButtons;
