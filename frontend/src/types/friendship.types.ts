import type { PublicUser } from "./user.types";

export type FriendshipStatus = "PENDING" | "ACCEPTED" | "BLOCKED";

export type FriendUser = Pick<PublicUser, "id" | "username" | "display_name" | "avatar_url">;

export interface Pagination {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

export interface FriendItem {
	id: string;
	friend: FriendUser;
}

export interface IncomingFriendRequest {
	id: string;
	sender: FriendUser;
}

export interface OutgoingFriendRequest {
	id: string;
	receiver: FriendUser;
}

export interface FriendsResponse {
	friends: FriendItem[];
	pagination: Pagination;
}

export interface IncomingFriendRequestsResponse {
	requests: IncomingFriendRequest[];
	pagination: Pagination;
}

export interface OutgoingFriendRequestsResponse {
	requests: OutgoingFriendRequest[];
	pagination: Pagination;
}

export interface SentFriendRequestResponse {
	id: string;
	status: FriendshipStatus;
	created_at: string;
}

export interface FriendshipStatusResponse {
	id: string;
	status: FriendshipStatus;
}

export interface RejectFriendRequestResponse {
	id: string;
}

export interface CancelFriendRequestResponse {
	count: number;
}

export interface RemoveFriendResponse {
	id: string;
}
