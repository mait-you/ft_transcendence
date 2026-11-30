import { isAxiosError } from "axios";
import { useState } from "react";

import {
	acceptFriendRequest,
	cancelFriendRequest,
	rejectFriendRequest,
	removeFriend,
	sendFriendRequest,
} from "@/services/friendshipService";
import type { ApiErrorResponse } from "@/types";

import { useFriends } from "./useFriends";
import { useIncomingRequests } from "./useIncomingRequests";
import { useOutgoingRequests } from "./useOutgoingRequests";

export const useFriendActions = () => {
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const { refetch: refetchFriends } = useFriends();
	const { refetch: refetchIncoming } = useIncomingRequests();
	const { refetch: refetchOutgoing } = useOutgoingRequests();

	const clearError = () => setError(null);

	const runAction = async (action: () => Promise<void>): Promise<boolean> => {
		setIsSaving(true);
		clearError();

		try {
			await action();
			return true;
		} catch (error) {
			if (
				isAxiosError(error) &&
				(error.response?.status === 404 || error.response?.status === 409)
			) {
				try {
					await refetchFriends();
					await refetchIncoming();
					await refetchOutgoing();
				} catch {
					// keep original mutation error
				}
			}

			let message: string | undefined;

			if (isAxiosError<ApiErrorResponse>(error)) {
				const apiMessage = error.response?.data?.message;
				message = Array.isArray(apiMessage) ? apiMessage[0] : apiMessage;
			}

			setError(message ?? "Failed to update friends.");
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	const sendRequest = (targetUserId: string) =>
		runAction(async () => {
			await sendFriendRequest(targetUserId);
			await refetchOutgoing();
		});

	const acceptRequest = (id: string) =>
		runAction(async () => {
			await acceptFriendRequest(id);
			await refetchFriends();
			await refetchIncoming();
		});

	const rejectRequest = (id: string) =>
		runAction(async () => {
			await rejectFriendRequest(id);
			await refetchIncoming();
		});

	const cancelRequest = (id: string) =>
		runAction(async () => {
			await cancelFriendRequest(id);
			await refetchOutgoing();
		});

	const unfriend = (id: string) =>
		runAction(async () => {
			await removeFriend(id);
			await refetchFriends();
		});

	return {
		isSaving,
		error,
		clearError,
		sendRequest,
		acceptRequest,
		rejectRequest,
		cancelRequest,
		unfriend,
	};
};

export default useFriendActions;
