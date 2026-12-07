import { PageHeader } from "@/components/layout/dashboard/PageHeader";
import {
	UsersToolbar,
	type RoleFilter,
	type StatusFilter,
} from "@/components/admin/users/UsersToolbar";
import { UsersTable, type ResultTypes } from "@/components/admin/users/UsersTable";
import { UserDetailsModal } from "@/components/admin/users/UserDetailsModal";
import { UserStatusModal } from "@/components/admin/users/UserStatusModal";
import { ChangeRoleModal } from "@/components/admin/users/ChangeRoleModal";
import { DeleteUserModal } from "@/components/admin/users/DeleteUserModal";
import { Alert, Pagination } from "@/components/ui";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/auth/useAuth";
import { useAdminRefresh } from "@/hooks/useAdminRefresh";
import { getApiErrorMessage } from "@/utils/apiError";
import {
	fetchAdminUsers,
	updateAdminUserRole,
	updateAdminUserStatus,
	deleteAdminUser,
} from "@/services/adminUserService";
import type { AdminUserView, UserRole } from "@/types";

export const Users = () => {
	const { t } = useTranslation();
	const { user: currentUser } = useAuth();
	const limit = 10;

	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [totalUsers, setTotalUsers] = useState(0);

	const [searchQuery, setSearchQuery] = useState("");
	const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

	const [users, setUsers] = useState<AdminUserView[]>([]);
	const [resultsStatus, setResultsStatus] = useState<ResultTypes>("loading");
	const [actionError, setActionError] = useState<string | null>(null);

	const [userForView, setUserForView] = useState<AdminUserView | null>(null);
	const [userForStatus, setUserForStatus] = useState<AdminUserView | null>(null);
	const [userForRole, setUserForRole] = useState<AdminUserView | null>(null);
	const [userForDelete, setUserForDelete] = useState<AdminUserView | null>(null);
	const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
	const [isUpdatingRole, setIsUpdatingRole] = useState(false);
	const [isDeletingUser, setIsDeletingUser] = useState(false);
	const [refreshKey, setRefreshKey] = useState(0);

	useEffect(() => {
		let cancelled = false;

		const loadUsers = async () => {
			setResultsStatus("loading");
			setActionError(null);
			try {
				const data = await fetchAdminUsers({
					page: currentPage,
					limit,
					role: roleFilter === "all" ? undefined : roleFilter,
					status: statusFilter === "all" ? undefined : statusFilter,
					search: searchQuery.trim() || undefined,
				});
				if (cancelled) {
					return;
				}
				// A live refresh can leave this page past the last one: move back.
				if (data.users.length === 0 && currentPage > 1 && data.totalPages > 0) {
					setCurrentPage(data.totalPages);
					return;
				}

				setUsers(data.users);
				setTotalPages(data.totalPages);
				setTotalUsers(data.totalUsers);
				setResultsStatus(data.users.length === 0 ? "empty" : "results");
			} catch {
				if (cancelled) {
					return;
				}
				setResultsStatus("error");
			}
		};

		loadUsers();

		return () => {
			cancelled = true;
		};
	}, [currentPage, searchQuery, roleFilter, statusFilter, refreshKey]);

	useAdminRefresh("users", () => setRefreshKey((prev) => prev + 1));

	const handleConfirmStatus = async (targetUser: AdminUserView) => {
		try {
			setIsUpdatingStatus(true);
			setActionError(null);
			const newStatus = !targetUser.is_active;
			await updateAdminUserStatus(targetUser.id, newStatus);
			setRefreshKey((prev) => prev + 1);
			setUserForStatus(null);
		} catch (error) {
			if (import.meta.env.DEV) {
				console.error("Failed to update user status:", error);
			}
			setActionError(getApiErrorMessage(error, t("AdminUsers.table.errorLoadFailed")));
		} finally {
			setIsUpdatingStatus(false);
		}
	};

	const handleConfirmRole = async (targetUser: AdminUserView, newRole: UserRole) => {
		try {
			setIsUpdatingRole(true);
			setActionError(null);
			await updateAdminUserRole(targetUser.id, newRole);
			setRefreshKey((prev) => prev + 1);
			setUserForRole(null);
		} catch (error) {
			if (import.meta.env.DEV) {
				console.error("Failed to update user role:", error);
			}
			setActionError(getApiErrorMessage(error, t("AdminUsers.table.errorLoadFailed")));
		} finally {
			setIsUpdatingRole(false);
		}
	};

	const handleConfirmDelete = async (targetUser: AdminUserView) => {
		try {
			setIsDeletingUser(true);
			setActionError(null);
			await deleteAdminUser(targetUser.id);
			if (users.length === 1 && currentPage > 1) {
				setCurrentPage((prev) => prev - 1);
			} else {
				setRefreshKey((prev) => prev + 1);
			}
		} catch (error) {
			if (import.meta.env.DEV) {
				console.error("Failed to delete user:", error);
			}
			setActionError(getApiErrorMessage(error, t("AdminUsers.table.errorDeleteFailed")));
		} finally {
			setUserForDelete(null);
			setIsDeletingUser(false);
		}
	};

	return (
		<>
			<PageHeader
				badge={t("AdminUsers.headerBadge")}
				title={t("AdminUsers.headerTitle")}
				subtitle={t("AdminUsers.headerSubtitle")}
			/>

			<UsersToolbar
				searchQuery={searchQuery}
				onSearchChange={(value) => {
					setSearchQuery(value);
					setCurrentPage(1);
				}}
				roleFilter={roleFilter}
				onRoleChange={(value) => {
					setRoleFilter(value);
					setCurrentPage(1);
				}}
				statusFilter={statusFilter}
				onStatusChange={(value) => {
					setStatusFilter(value);
					setCurrentPage(1);
				}}
			/>

			{actionError && (
				<Alert variant="danger" onClose={() => setActionError(null)} className="mb-6">
					{actionError}
				</Alert>
			)}

			<UsersTable
				users={users}
				resultsStatus={resultsStatus}
				totalFilteredCount={totalUsers}
				currentUserId={currentUser?.id}
				onViewUser={(user) => setUserForView(user)}
				onChangeRole={(user) => setUserForRole(user)}
				onToggleStatus={(user) => setUserForStatus(user)}
				onDeleteUser={(user) => setUserForDelete(user)}
			/>

			{totalPages > 1 && (
				<Pagination
					page={currentPage}
					totalPages={totalPages}
					onPageChange={setCurrentPage}
					size="md"
					radius="md"
					variant="primary"
					className="mt-10 mx-auto"
				/>
			)}

			<UserDetailsModal
				key={userForView?.id}
				user={userForView}
				onClose={() => setUserForView(null)}
				isCurrent={currentUser?.id === userForView?.id}
			/>

			<UserStatusModal
				user={userForStatus}
				isUpdating={isUpdatingStatus}
				onClose={() => setUserForStatus(null)}
				onConfirm={handleConfirmStatus}
			/>

			<ChangeRoleModal
				user={userForRole}
				isUpdating={isUpdatingRole}
				onClose={() => setUserForRole(null)}
				onConfirm={handleConfirmRole}
			/>

			<DeleteUserModal
				user={userForDelete}
				isDeleting={isDeletingUser}
				onClose={() => setUserForDelete(null)}
				onConfirm={handleConfirmDelete}
			/>
		</>
	);
};

export default Users;
