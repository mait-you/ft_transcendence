import { Kbd, Modal } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

import { Alert, Button, ResultsState, SearchField } from "@/components/ui";
import type { FriendItem, IncomingFriendRequest, OutgoingFriendRequest, PublicUser } from "@/types";

import { DiscoverUserRow } from "./DiscoverUserRow";

export interface DiscoverModalProps {
	users: PublicUser[];
	friends: FriendItem[];
	incomingRequests: IncomingFriendRequest[];
	outgoingRequests: OutgoingFriendRequest[];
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
	const [search, setSearch] = useState("");

	const searchTrim = search.trim().toLowerCase();
	const discoverUsers = users.filter((u) => {
		if (!searchTrim) {
			return true;
		}
		return (
			u.display_name.toLowerCase().includes(searchTrim) ||
			(u.username?.toLowerCase().includes(searchTrim) ?? false)
		);
	});

	const renderActions = (userId: string) => {
		const friendId = friends.find((item) => item.friend.id === userId)?.id;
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

		const incomingId = incomingRequests.find((item) => item.sender.id === userId)?.id;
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

		const outgoingId = outgoingRequests.find((item) => item.receiver.id === userId)?.id;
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
			<Modal.Container placement="top" size="md" className="pt-16">
				<Modal.Dialog className="rounded-lg p-3">
					{({ close }) => (
						<>
							<Modal.Header className="flex flex-row items-center gap-2">
								<SearchField
									variant="ghost"
									value={search}
									onChange={setSearch}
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

							<Modal.Body className="flex max-h-80 flex-col gap-3 scrollbar-hide pt-2">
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
										{discoverUsers.map((user) => (
											<DiscoverUserRow
												key={user.id}
												user={user}
												actions={renderActions(user.id)}
											/>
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
