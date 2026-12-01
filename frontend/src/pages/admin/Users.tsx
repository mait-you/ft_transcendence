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
import { Alert, Pagination } from "@/components/ui";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/auth/useAuth";
import { useDebounceValue } from "usehooks-ts";
import {
	fetchAdminUsers,
	updateAdminUserRole,
	updateAdminUserStatus,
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
	const [debouncedSearch] = useDebounceValue(searchQuery, 350);
	const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
	const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

	const [users, setUsers] = useState<AdminUserView[]>([]);
	const [resultsStatus, setResultsStatus] = useState<ResultTypes>("loading");
	const [actionLoadingId] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);

	const [userForView, setUserForView] = useState<AdminUserView | null>(null);
	const [userForStatus, setUserForStatus] = useState<AdminUserView | null>(null);
	const [userForRole, setUserForRole] = useState<AdminUserView | null>(null);
	const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
	const [isUpdatingRole, setIsUpdatingRole] = useState(false);

	const [prevSearch, setPrevSearch] = useState(debouncedSearch);
	const [prevRole, setPrevRole] = useState(roleFilter);

	if (debouncedSearch !== prevSearch || roleFilter !== prevRole) {
		setPrevSearch(debouncedSearch);
		setPrevRole(roleFilter);
		setCurrentPage(1);
	}

	useEffect(() => {
		let isMounted = true;

		const loadUsers = async () => {
			setResultsStatus("loading");
			setActionError(null);
			try {
				const data = await fetchAdminUsers({
					page: currentPage,
					limit,
					role: roleFilter === "all" ? undefined : roleFilter,
					search: debouncedSearch.trim() || undefined,
				});

				if (isMounted) {
					setUsers(data.users);
					setTotalPages(data.totalPages);
					setTotalUsers(data.totalUsers);
					setResultsStatus(data.users.length === 0 ? "empty" : "results");
				}
			} catch {
				if (isMounted) {
					setResultsStatus("error");
				}
			}
		};

		loadUsers();

		return () => {
			isMounted = false;
		};
	}, [currentPage, debouncedSearch, roleFilter]);

	const handleConfirmStatus = async (targetUser: AdminUserView) => {
		try {
			setIsUpdatingStatus(true);
			setActionError(null);
			const newStatus = !targetUser.is_active;
			await updateAdminUserStatus(targetUser.id, newStatus);
			setUsers((prev) =>
				prev.map((u) => (u.id === targetUser.id ? { ...u, is_active: newStatus } : u)),
			);
			setUserForStatus(null);
		} catch (error) {
			console.error("Failed to update user status:", error);
			setActionError(t("AdminUsers.table.errorLoadFailed"));
		} finally {
			setIsUpdatingStatus(false);
		}
	};

	const handleConfirmRole = async (targetUser: AdminUserView, newRole: UserRole) => {
		try {
			setIsUpdatingRole(true);
			setActionError(null);
			await updateAdminUserRole(targetUser.id, newRole);
			setUsers((prev) =>
				prev.map((u) => (u.id === targetUser.id ? { ...u, user_role: newRole } : u)),
			);
			setUserForRole(null);
		} catch (error) {
			console.error("Failed to update user role:", error);
			setActionError(t("AdminUsers.table.errorLoadFailed"));
		} finally {
			setIsUpdatingRole(false);
		}
	};

	const displayedUsers =
		statusFilter === "all"
			? users
			: users.filter((u) => (statusFilter === "active" ? u.is_active : !u.is_active));

	return (
		<>
			<PageHeader
				badge={t("AdminUsers.headerBadge")}
				title={t("AdminUsers.headerTitle")}
				subtitle={t("AdminUsers.headerSubtitle")}
			/>

			<UsersToolbar
				searchQuery={searchQuery}
				onSearchChange={setSearchQuery}
				roleFilter={roleFilter}
				onRoleChange={setRoleFilter}
				statusFilter={statusFilter}
				onStatusChange={setStatusFilter}
			/>

			{actionError && (
				<Alert
					variant="danger"
					title={t("AdminUsers.table.errorLoadFailed")}
					onClose={() => setActionError(null)}
					className="mb-6"
				>
					{actionError}
				</Alert>
			)}

			<UsersTable
				users={displayedUsers}
				resultsStatus={resultsStatus}
				totalFilteredCount={totalUsers}
				currentUserId={currentUser?.id}
				actionLoadingId={actionLoadingId}
				onViewUser={(user) => setUserForView(user)}
				onChangeRole={(user) => setUserForRole(user)}
				onToggleStatus={(user) => setUserForStatus(user)}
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
		</>
	);
};

export default Users;
