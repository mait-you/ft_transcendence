import { Kbd, Modal, Spinner } from "@heroui/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuSearch } from "react-icons/lu";

import { Alert, Button, ResultsState, SearchField } from "@/components/ui";
import { useDiscoverUsers } from "@/hooks/user/useDiscoverUsers";
import type { FriendItem, IncomingFriendRequest, OutgoingFriendRequest } from "@/types";

import { DiscoverUserRow } from "./DiscoverUserRow";

export interface DiscoverModalProps {
	friends: FriendItem[];
	incomingRequests: IncomingFriendRequest[];
	outgoingRequests: OutgoingFriendRequest[];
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
	friends,
	incomingRequests,
	outgoingRequests,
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
	const [isOpen, setIsOpen] = useState(false);

	const [search, setSearch] = useState("");
	const {
		users,
		loading,
		loadingMore,
		loadMoreFailed,
		hasNextPage,
		loadMore,
		sentryRef,
		rootRef,
	} = useDiscoverUsers(isOpen, search);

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
					{t("DiscoverModal.unfriend")}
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
						{t("DiscoverModal.accept")}
					</Button>
					<Button
						size="sm"
						variant="danger-soft"
						isDisabled={isSaving}
						onClick={() => void rejectRequest(incomingId)}
					>
						{t("DiscoverModal.reject")}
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
					{t("DiscoverModal.cancel")}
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
				{t("DiscoverModal.addFriend")}
			</Button>
		);
	};

	const emptyMessage = search.trim()
		? t("DiscoverModal.emptyNoSearchResults")
		: t("DiscoverModal.emptyDiscover");

	return (
		<Modal isOpen={isOpen} onOpenChange={setIsOpen}>
			<Button variant="ghost-soft" isIconOnly radius="full">
				<LuSearch />
			</Button>

			<Modal.Backdrop variant="blur">
				<Modal.Container placement="top" size="md" className="pt-16">
					<Modal.Dialog className="rounded-lg p-3">
						<Modal.Header className="flex flex-row items-center gap-2">
							<SearchField
								variant="ghost"
								value={search}
								onChange={setSearch}
								placeholder={t("DiscoverModal.searchPlaceholder")}
								className="flex-1"
								autoFocus
							/>
							<Button
								type="button"
								size="sm"
								variant="ghost"
								onClick={() => setIsOpen(false)}
							>
								<Kbd>
									<Kbd.Content>Esc</Kbd.Content>
								</Kbd>
							</Button>
						</Modal.Header>

						<Modal.Body className="flex flex-col gap-3 pt-2">
							{error && (
								<Alert
									variant="danger"
									title={t("DiscoverModal.errorTitle")}
									onClose={clearError}
								>
									{error}
								</Alert>
							)}

							<ResultsState
								loading={loading}
								isEmpty={users.length === 0}
								emptyMessage={emptyMessage}
								layout="list"
								skeletonClassName="h-16 w-full"
							>
								<div
									ref={rootRef}
									className="flex max-h-112 flex-col gap-3 overflow-y-auto scrollbar-hide"
								>
									{users.map((user) => (
										<DiscoverUserRow
											key={user.id}
											user={user}
											onSelect={() => setIsOpen(false)}
										>
											{renderActions(user.id)}
										</DiscoverUserRow>
									))}

									{(hasNextPage || loadingMore) && (
										<div ref={sentryRef} className="flex justify-center py-2">
											{loadingMore && <Spinner size="sm" />}
											{loadMoreFailed && !loadingMore && (
												<Button
													size="sm"
													variant="secondary"
													onClick={loadMore}
												>
													{t("ResultsState.tryAgain")}
												</Button>
											)}
										</div>
									)}
								</div>
							</ResultsState>
						</Modal.Body>
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
		</Modal>
	);
};

export default DiscoverModal;
