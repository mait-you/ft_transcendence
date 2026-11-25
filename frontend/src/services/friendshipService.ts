import type {
	ApiSuccessResponse,
	CancelFriendRequestResponse,
	FriendshipStatusResponse,
	FriendsResponse,
	IncomingFriendRequestsResponse,
	OutgoingFriendRequestsResponse,
	RejectFriendRequestResponse,
	RemoveFriendResponse,
	SentFriendRequestResponse,
} from "@/types";

import api from "./api";

export const fetchFriends = async (): Promise<FriendsResponse> => {
	const response = await api.get<ApiSuccessResponse<FriendsResponse>>("/api/friends");
	return response.data.data;
};

export const fetchIncomingRequests = async (): Promise<IncomingFriendRequestsResponse> => {
	const response = await api.get<ApiSuccessResponse<IncomingFriendRequestsResponse>>(
		"/api/friends/requests/incoming",
	);
	return response.data.data;
};

export const fetchOutgoingRequests = async (): Promise<OutgoingFriendRequestsResponse> => {
	const response = await api.get<ApiSuccessResponse<OutgoingFriendRequestsResponse>>(
		"/api/friends/requests/outgoing",
	);
	return response.data.data;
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
