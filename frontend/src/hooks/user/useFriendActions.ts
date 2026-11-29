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

const getErrorMessage = (err: unknown, fallback: string): string => {
	const apiMessage = isAxiosError<ApiErrorResponse>(err)
		? err.response?.data?.message
		: undefined;

	const message = Array.isArray(apiMessage) ? apiMessage[0] : apiMessage;
	return message ?? fallback;
};

export const useFriendActions = () => {
	const [isSaving, setIsSaving] = useState(false);
	const [actionError, setActionError] = useState<string | null>(null);
	const [dismissedQueryError, setDismissedQueryError] = useState<unknown>(null);

	const { friends, refetch: refetchFriends, error: friendsError } = useFriends();
	const {
		incomingRequests,
		refetch: refetchIncoming,
		error: incomingError,
	} = useIncomingRequests();
	const {
		outgoingRequests,
		refetch: refetchOutgoing,
		error: outgoingError,
	} = useOutgoingRequests();

	const queryError = friendsError ?? incomingError ?? outgoingError;
	const activeQueryError = queryError !== dismissedQueryError ? queryError : null;
	const error =
		actionError ??
		(activeQueryError ? getErrorMessage(activeQueryError, "Failed to load friends.") : null);

	const clearError = () => {
		setActionError(null);
		setDismissedQueryError(queryError);
	};

	const refreshAll = async () => {
		await Promise.all([refetchFriends(), refetchIncoming(), refetchOutgoing()]);
	};

	const runUpdate = async (
		request: () => Promise<unknown>,
		refetchAffected: () => Promise<unknown>,
	) => {
		setIsSaving(true);
		clearError();

		try {
			await request();
			await refetchAffected();
			return true;
		} catch (err) {
			if (
				isAxiosError(err) &&
				(err.response?.status === 404 || err.response?.status === 409)
			) {
				try {
					await refreshAll();
				} catch {
					// keep original mutation error
				}
			}
			setActionError(getErrorMessage(err, "Failed to update friends."));
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	const sendRequest = (targetUserId: string) =>
		runUpdate(
			() => sendFriendRequest(targetUserId),
			() => refetchOutgoing(),
		);

	const acceptRequest = (id: string) =>
		runUpdate(
			() => acceptFriendRequest(id),
			() => Promise.all([refetchFriends(), refetchIncoming()]),
		);

	const rejectRequest = (id: string) =>
		runUpdate(
			() => rejectFriendRequest(id),
			() => refetchIncoming(),
		);

	const cancelRequest = (id: string) =>
		runUpdate(
			() => cancelFriendRequest(id),
			() => refetchOutgoing(),
		);

	const unfriend = (id: string) =>
		runUpdate(
			() => removeFriend(id),
			() => refetchFriends(),
		);

	return {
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
	};
};

export default useFriendActions;
