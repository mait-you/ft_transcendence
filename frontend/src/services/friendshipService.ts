import type {
	ApiSuccessResponse,
	CancelFriendRequestResponse,
	FriendItem,
	FriendshipStatusResponse,
	PaginationQuery,
	FriendsResponse,
	IncomingFriendRequest,
	IncomingFriendRequestsResponse,
	OutgoingFriendRequest,
	OutgoingFriendRequestsResponse,
	Pagination,
	RejectFriendRequestResponse,
	RemoveFriendResponse,
	SentFriendRequestResponse,
} from "@/types";

import api from "./api";

type PaginatedFriendsResponse<T> = ApiSuccessResponse<T[]> & { meta?: Pagination };

const defaultMeta: Pagination = {
	page: 1,
	limit: 10,
	totalPages: 0,
	totalItems: 0,
};

export const fetchFriends = async (query: PaginationQuery = {}): Promise<FriendsResponse> => {
	const response = await api.get<PaginatedFriendsResponse<FriendItem>>("/api/friends", {
		params: query,
	});
	return {
		friends: response.data.data,
		meta: response.data.meta ?? defaultMeta,
	};
};

export const fetchIncomingRequests = async (
	query: PaginationQuery = {},
): Promise<IncomingFriendRequestsResponse> => {
	const response = await api.get<PaginatedFriendsResponse<IncomingFriendRequest>>(
		"/api/friends/requests/incoming",
		{ params: query },
	);
	return {
		requests: response.data.data,
		meta: response.data.meta ?? defaultMeta,
	};
};

export const fetchOutgoingRequests = async (
	query: PaginationQuery = {},
): Promise<OutgoingFriendRequestsResponse> => {
	const response = await api.get<PaginatedFriendsResponse<OutgoingFriendRequest>>(
		"/api/friends/requests/outgoing",
		{ params: query },
	);
	return {
		requests: response.data.data,
		meta: response.data.meta ?? defaultMeta,
	};
};

export const sendFriendRequest = async (
	targetUserId: string,
): Promise<SentFriendRequestResponse> => {
	const response = await api.post<ApiSuccessResponse<SentFriendRequestResponse>>(
		"/api/friends/request",
		{ targetUserId },
	);
	return response.data.data;
};

export const acceptFriendRequest = async (id: string): Promise<FriendshipStatusResponse> => {
	const response = await api.patch<ApiSuccessResponse<FriendshipStatusResponse>>(
		`/api/friends/requests/${id}/accept`,
	);
	return response.data.data;
};

export const rejectFriendRequest = async (id: string): Promise<RejectFriendRequestResponse> => {
	const response = await api.patch<ApiSuccessResponse<RejectFriendRequestResponse>>(
		`/api/friends/requests/${id}/reject`,
	);
	return response.data.data;
};

export const cancelFriendRequest = async (id: string): Promise<CancelFriendRequestResponse> => {
	const response = await api.delete<ApiSuccessResponse<CancelFriendRequestResponse>>(
		`/api/friends/requests/${id}`,
	);
	return response.data.data;
};

export const removeFriend = async (id: string): Promise<RemoveFriendResponse> => {
	const response = await api.delete<ApiSuccessResponse<RemoveFriendResponse>>(
		`/api/friends/${id}`,
	);
	return response.data.data;
};
