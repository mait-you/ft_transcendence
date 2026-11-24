import { Kbd, Modal } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { Alert, Avatar, Button, ResultsState, SearchField } from "@/components/ui";
import type { FriendItem, IncomingFriendRequest, OutgoingFriendRequest, PublicUser } from "@/types";

export interface DiscoverModalProps {
	users: PublicUser[];
	friends: FriendItem[];
	incomingRequests: IncomingFriendRequest[];
	outgoingRequests: OutgoingFriendRequest[];
	search: string;
	onSearchChange: (value: string) => void;
	loading: boolean;
	isSaving: boolean;
	error: string | null;
	clearError: () => void;
	sendRequest: (targetUserId: string) => Promise<boolean>;
	acceptRequest: (id: string) => Promise<boolean>;
	rejectRequest: (id: string) => Promise<boolean>;
	cancelRequest: (id: string) => Promise<boolean>;
	unfriend: (id: string) => Promise<boolean>;
}

export const DiscoverModal = ({
	users,
	friends,
	incomingRequests,
	outgoingRequests,
	search,
	onSearchChange,
	loading,
	isSaving,
	error,
	clearError,
	sendRequest,
	acceptRequest,
	rejectRequest,
	cancelRequest,
	unfriend,
}: DiscoverModalProps) => {
	const { t } = useTranslation();

	const friendByUserId = new Map(friends.map((item) => [item.friend.id, item.id]));
	const incomingByUserId = new Map(incomingRequests.map((item) => [item.sender.id, item.id]));
	const outgoingByUserId = new Map(outgoingRequests.map((item) => [item.receiver.id, item.id]));

	const query = search.trim().toLowerCase();
	const discoverUsers = users.filter((u) => {
		if (!query) {
			return true;
		}
		return (
			u.display_name.toLowerCase().includes(query) ||
			(u.username?.toLowerCase().includes(query) ?? false)
		);
	});

	const renderActions = (userId: string) => {
		const friendId = friendByUserId.get(userId);
		if (friendId) {
			return (
				<Button
					size="sm"
					variant="danger-soft"
					isDisabled={isSaving}
					onClick={() => void unfriend(friendId)}
				>
					{t("Friends.actions.unfriend", { defaultValue: "Unfriend" })}
				</Button>
			);
		}

		const incomingId = incomingByUserId.get(userId);
		if (incomingId) {
			return (
				<div className="flex shrink-0 items-center gap-2">
					<Button
						size="sm"
						variant="primary"
						isDisabled={isSaving}
						onClick={() => void acceptRequest(incomingId)}
					>
						{t("Friends.actions.accept", { defaultValue: "Accept" })}
					</Button>
					<Button
						size="sm"
						variant="danger-soft"
						isDisabled={isSaving}
						onClick={() => void rejectRequest(incomingId)}
					>
						{t("Friends.actions.reject", { defaultValue: "Reject" })}
					</Button>
				</div>
			);
		}

		const outgoingId = outgoingByUserId.get(userId);
		if (outgoingId) {
			return (
				<Button
					size="sm"
					variant="secondary"
					isDisabled={isSaving}
					onClick={() => void cancelRequest(outgoingId)}
				>
					{t("Friends.actions.cancel", { defaultValue: "Cancel" })}
				</Button>
			);
		}

		return (
			<Button
				size="sm"
				variant="primary"
				isDisabled={isSaving}
				onClick={() => void sendRequest(userId)}
			>
				{t("Friends.actions.addFriend", { defaultValue: "Add Friend" })}
			</Button>
		);
	};

	return (
		<Modal.Backdrop variant="blur">
			<Modal.Container placement="top" size="md" className="pt-14">
				<Modal.Dialog className="rounded-lg p-3">
					{({ close }) => (
						<>
							<Modal.Header className="flex flex-row items-center gap-2">
								<SearchField
									variant="ghost"
									value={search}
									onChange={onSearchChange}
									placeholder={t("Friends.searchPlaceholder", {
										defaultValue: "Search users...",
									})}
									className="flex-1"
									autoFocus
								/>
								<Button type="button" size="sm" variant="ghost" onClick={close}>
									<Kbd>
										<Kbd.Content>Esc</Kbd.Content>
									</Kbd>
								</Button>
							</Modal.Header>

							<Modal.Body className="flex max-h-96 flex-col gap-3 overflow-y-auto pt-2">
								{error && (
									<Alert
										variant="danger"
										title={t("Friends.errorTitle", {
											defaultValue: "Something went wrong",
										})}
										onClose={clearError}
									>
										{error}
									</Alert>
								)}

								<ResultsState
									loading={loading}
									isEmpty={discoverUsers.length === 0}
									emptyMessage={
										users.length === 0
											? t("Friends.empty.discover", {
													defaultValue: "No users available.",
												})
											: t("Friends.empty.noSearchResults", {
													defaultValue: "No users match your search.",
												})
									}
									layout="list"
									skeletonClassName="h-16 w-full"
								>
									<div className="flex flex-col gap-3">
										{discoverUsers.map((u) => (
											<div
												key={u.id}
												className="flex items-center justify-between gap-4 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-raised"
											>
												<div className="flex min-w-0 items-center gap-3">
													<Avatar
														size="sm"
														variant="tertiary"
														name={u.username || u.id}
														alt={u.display_name}
														src={u.avatar_url ?? undefined}
													/>
													<div className="flex min-w-0 flex-col">
														<span className="truncate font-semibold text-default">
															{u.display_name}
														</span>
														{u.username && (
															<span className="truncate text-xs text-secondary">
																@{u.username}
															</span>
														)}
													</div>
												</div>

												{renderActions(u.id)}
											</div>
										))}
									</div>
								</ResultsState>
							</Modal.Body>
						</>
					)}
				</Modal.Dialog>
			</Modal.Container>
		</Modal.Backdrop>
	);
};

export default DiscoverModal;
