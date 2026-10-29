import { prisma } from "../config/prisma.js";
import type { FriendsQueryInput, FriendRequestInput } from "../validations/friendshipValidation.js";
import { Prisma } from "@prisma/client";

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

async function sendFriendRequest(id: string, data: FriendRequestInput) {
	if (id === data.targetUserId) {
		return { error: "SELF_REQUEST" };
	}

	const targetUser = await prisma.users.findUnique({
		where: {
			id: data.targetUserId,
			is_active: true,
		},
		select: { id: true },
	});
	if (!targetUser) {
		return { error: "USER_NOT_FOUND" };
	}

	const [userLowId, userHighId] = [id, targetUser.id].sort();
	try {
		const friendship = await prisma.friendships.create({
			data: {
				user_low_id: userLowId,
				user_high_id: userHighId,
				requester_id: id,
				status: "PENDING",
			},
			select: {
				id: true,
				status: true,
				created_at: true,
			},
		});
		return friendship;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
			return { error: "RELATIONSHIP_EXISTS" };
		}
		throw err;
	}
}

export { fetchFriends, fetchFriendRequests, sendFriendRequest };
