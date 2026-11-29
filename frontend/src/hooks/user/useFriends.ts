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
	Pagination,
	PublicUser,
	UsersResponse,
} from "@/types";

const defaultMeta: Pagination = {
	page: 1,
	limit: 10,
	totalPages: 0,
	totalItems: 0,
};

interface FriendsData {
	friends: FriendItem[];
	friendsMeta: Pagination;
	incomingRequests: IncomingFriendRequest[];
	incomingMeta: Pagination;
	outgoingRequests: OutgoingFriendRequest[];
	outgoingMeta: Pagination;
	users: PublicUser[];
	usersMeta: Pagination;
}

const getErrorMessage = (err: unknown, fallback: string): string => {
	const apiMessage = isAxiosError<ApiErrorResponse>(err)
		? err.response?.data?.message
		: undefined;

	const message = Array.isArray(apiMessage) ? apiMessage[0] : apiMessage;
	return message ?? fallback;
};

const fetchAllUsers = async (): Promise<UsersResponse> => {
	const firstPage = await fetchUsers();
	const { totalPages, limit } = firstPage.meta;
	const users = [...firstPage.users];

	for (let page = 2; page <= totalPages; page++) {
		const result = await fetchUsers({ page, limit });
		users.push(...result.users);
	}

	return { users, meta: firstPage.meta };
};

const fetchFriendsData = async (userId?: string): Promise<FriendsData> => {
	const [friendsData, incomingData, outgoingData, usersData] = await Promise.all([
		fetchFriends(),
		fetchIncomingRequests(),
		fetchOutgoingRequests(),
		fetchAllUsers(),
	]);

	return {
		friends: friendsData.friends,
		friendsMeta: friendsData.meta,
		incomingRequests: incomingData.requests,
		incomingMeta: incomingData.meta,
		outgoingRequests: outgoingData.requests,
		outgoingMeta: outgoingData.meta,
		users: usersData.users.filter((u) => u.id !== userId),
		usersMeta: usersData.meta,
	};
};

export const useFriends = () => {
	const { user } = useAuth();
	const [data, setData] = useState<FriendsData>({
		friends: [],
		friendsMeta: defaultMeta,
		incomingRequests: [],
		incomingMeta: defaultMeta,
		outgoingRequests: [],
		outgoingMeta: defaultMeta,
		users: [],
		usersMeta: defaultMeta,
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
