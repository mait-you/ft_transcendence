import { prisma } from "../config/prisma.js";
import type { FriendsQueryInput } from "../validations/friendshipValidation.js";

async function fetchFriends(id: string, data: FriendsQueryInput) {
	const friendships = await prisma.friendships.findMany({
		where: {
			status: "ACCEPTED",
			OR: [{ user_low_id: id }, { user_high_id: id }],
		},
		skip: (data.page - 1) * data.limit,
		take: data.limit,
		orderBy: [{ created_at: "desc" }, { id: "desc" }],
		select: {
			user_low: {
				select: { id: true, display_name: true, avatar_url: true },
			},
			user_high: {
				select: { id: true, display_name: true, avatar_url: true },
			},
		},
	});

	return friendships.map((friendship) =>
		friendship.user_low.id === id ? friendship.user_high : friendship.user_low,
	);
}

async function fetchFriendRequests(id: string, data: FriendsQueryInput) {
	const friendships = await prisma.friendships.findMany({
		where: {
			status: "PENDING",
			OR: [{ user_low_id: id }, { user_high_id: id }],
			requester_id: { not: id },
		},
		skip: (data.page - 1) * data.limit,
		take: data.limit,
		orderBy: [{ created_at: "desc" }, { id: "desc" }],
		select: {
			id: true,
			user_low: {
				select: { id: true, display_name: true, avatar_url: true },
			},
			user_high: {
				select: { id: true, display_name: true, avatar_url: true },
			},
		},
	});

	return friendships.map((friendship) => ({
		id: friendship.id,
		sender: friendship.user_low.id === id ? friendship.user_high : friendship.user_low,
	}));
}

export { fetchFriends, fetchFriendRequests };
