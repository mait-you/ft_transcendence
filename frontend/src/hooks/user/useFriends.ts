import { isAxiosError } from "axios";
import { useEffect, useState } from "react";

import { useAuth } from "@/hooks/auth/useAuth";
import {
	acceptFriendRequest,
	cancelFriendRequest,
	fetchFriends,
	fetchIncomingRequests,
	fetchOutgoingRequests,
	rejectFriendRequest,
	removeFriend,
	sendFriendRequest,
} from "@/services/friendshipService";
import { fetchUsers } from "@/services/userService";
import type {
	ApiErrorResponse,
	FriendItem,
	IncomingFriendRequest,
	OutgoingFriendRequest,
	PublicUser,
} from "@/types";

interface FriendsData {
	friends: FriendItem[];
	incomingRequests: IncomingFriendRequest[];
	outgoingRequests: OutgoingFriendRequest[];
	users: PublicUser[];
}

const getErrorMessage = (err: unknown, fallback: string): string => {
	const apiMessage = isAxiosError<ApiErrorResponse>(err)
		? err.response?.data?.message
		: undefined;

	const message = Array.isArray(apiMessage) ? apiMessage[0] : apiMessage;
	return message ?? fallback;
};

const fetchFriendsData = async (userId?: string): Promise<FriendsData> => {
	const [friendsData, incomingData, outgoingData, usersData] = await Promise.all([
		fetchFriends(),
		fetchIncomingRequests(),
		fetchOutgoingRequests(),
		fetchUsers(),
	]);

	return {
		friends: friendsData.friends,
		incomingRequests: incomingData.requests,
		outgoingRequests: outgoingData.requests,
		users: usersData.filter((u) => u.id !== userId),
	};
};

export const useFriends = () => {
	const { user } = useAuth();
	const [data, setData] = useState<FriendsData>({
		friends: [],
		incomingRequests: [],
		outgoingRequests: [],
		users: [],
	});
	const [loading, setLoading] = useState(true);
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const clearError = () => setError(null);

	useEffect(() => {
		let active = true;

		const loadInitial = async () => {
			try {
				const nextData = await fetchFriendsData(user?.id);
				if (active) {
					setData(nextData);
				}
			} catch (err) {
				if (!active) {
					return;
				}
				setError(getErrorMessage(err, "Failed to load friends."));
			}
			if (active) {
				setLoading(false);
			}
		};

		loadInitial();

		return () => {
			active = false;
		};
	}, [user?.id]);

	const runUpdate = async (request: () => Promise<unknown>) => {
		setIsSaving(true);
		clearError();

		try {
			await request();
			const nextData = await fetchFriendsData(user?.id);
			setData(nextData);
			return true;
		} catch (err) {
			if (
				isAxiosError(err) &&
				(err.response?.status === 404 || err.response?.status === 409)
			) {
				try {
					const nextData = await fetchFriendsData(user?.id);
					setData(nextData);
				} catch {
					// keep original mutation error
				}
			}
			setError(getErrorMessage(err, "Failed to update friends."));
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	return {
		...data,
		loading,
		isSaving,
		error,
		clearError,
		sendRequest: (targetUserId: string) => runUpdate(() => sendFriendRequest(targetUserId)),
		acceptRequest: (id: string) => runUpdate(() => acceptFriendRequest(id)),
		rejectRequest: (id: string) => runUpdate(() => rejectFriendRequest(id)),
		cancelRequest: (id: string) => runUpdate(() => cancelFriendRequest(id)),
		unfriend: (id: string) => runUpdate(() => removeFriend(id)),
	};
};

export default useFriends;
