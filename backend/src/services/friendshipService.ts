import { prisma } from "../config/prisma.js";
import type { FriendRequestInput } from "../validations/friendshipValidation.js";
import type { PaginationQueryInput } from "../validations/globalValidation.js";
import { Prisma } from "@prisma/client";
import { AppError } from "../utils/errors.js";

const friendshipUserSelect = {
	id: true,
	user_low: {
		select: { id: true, username: true, display_name: true, avatar_url: true },
	},
	user_high: {
		select: { id: true, username: true, display_name: true, avatar_url: true },
	},
} as const satisfies Prisma.friendshipsSelect;

async function paginateFriendships(
	where: Prisma.friendshipsWhereInput,
	data: PaginationQueryInput,
) {
	const [friendships, meta] = await prisma.friendships
		.paginate({
			where,
			orderBy: { created_at: "desc" },
			select: friendshipUserSelect,
		})
		.withPages({
			page: data.page,
			limit: data.limit,
			includePageCount: true,
		});

	return {
		friendships,
		pageCount: meta.pageCount,
		totalCount: meta.totalCount,
	};
}

async function fetchFriends(id: string, data: PaginationQueryInput) {
	const { friendships, pageCount, totalCount } = await paginateFriendships(
		{
			status: "ACCEPTED",
			OR: [{ user_low_id: id }, { user_high_id: id }],
		},
		data,
	);

	const friends = friendships.map((friendship) => ({
		id: friendship.id,
		friend: friendship.user_low.id === id ? friendship.user_high : friendship.user_low,
	}));

	return {
		friends,
		pageCount,
		totalCount,
	};
}

async function fetchFriendRequests(id: string, data: PaginationQueryInput) {
	const { friendships, pageCount, totalCount } = await paginateFriendships(
		{
			status: "PENDING",
			OR: [{ user_low_id: id }, { user_high_id: id }],
			requester_id: { not: id },
		},
		data,
	);

	const requests = friendships.map((friendship) => ({
		id: friendship.id,
		sender: friendship.user_low.id === id ? friendship.user_high : friendship.user_low,
	}));

	return {
		requests,
		pageCount,
		totalCount,
	};
}

async function fetchOutgoingFriendRequests(id: string, data: PaginationQueryInput) {
	const { friendships, pageCount, totalCount } = await paginateFriendships(
		{
			status: "PENDING",
			requester_id: id,
		},
		data,
	);

	const requests = friendships.map((friendship) => ({
		id: friendship.id,
		receiver: friendship.user_low.id === id ? friendship.user_high : friendship.user_low,
	}));

	return {
		requests,
		pageCount,
		totalCount,
	};
}

async function deleteFriendRequest(userId: string, friendshipId: string) {
	const result = await prisma.friendships.deleteMany({
		where: {
			id: friendshipId,
			requester_id: userId,
			status: "PENDING",
		},
	});
	if (result.count === 0) {
		throw new AppError(404, "Pending request not found");
	}
	return result;
}

async function sendFriendRequest(id: string, data: FriendRequestInput) {
	if (id === data.targetUserId) {
		throw new AppError(400, "SELF_REQUEST");
	}

	const targetUser = await prisma.users.findUnique({
		where: {
			id: data.targetUserId,
			is_active: true,
		},
		select: { id: true },
	});
	if (!targetUser) {
		throw new AppError(404, "USER_NOT_FOUND");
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
			throw new AppError(409, "RELATIONSHIP_EXISTS");
		}
		throw err;
	}
}

async function acceptFriendRequest(id: string, friendshipId: string) {
	const friendship = await prisma.friendships.findUnique({
		where: { id: friendshipId },
	});
	if (!friendship) {
		throw new AppError(404, "REQUEST_NOT_FOUND");
	}

	if (
		friendship.requester_id === id ||
		(friendship.user_low_id !== id && friendship.user_high_id !== id)
	) {
		throw new AppError(403, "FORBIDDEN");
	}

	if (friendship.status !== "PENDING") {
		throw new AppError(409, "REQUEST_NOT_PENDING");
	}

	const result = await prisma.friendships.updateMany({
		where: {
			id: friendship.id,
			status: "PENDING",
		},
		data: {
			status: "ACCEPTED",
		},
	});
	if (result.count === 0) {
		throw new AppError(409, "REQUEST_NOT_PENDING");
	}

	return { id: friendship.id, status: "ACCEPTED" };
}

async function rejectFriendRequest(id: string, friendshipId: string) {
	const friendship = await prisma.friendships.findUnique({
		where: { id: friendshipId },
	});

	if (!friendship) {
		throw new AppError(404, "REQUEST_NOT_FOUND");
	}

	if (
		friendship.requester_id === id ||
		(friendship.user_low_id !== id && friendship.user_high_id !== id)
	) {
		throw new AppError(403, "FORBIDDEN");
	}

	if (friendship.status !== "PENDING") {
		throw new AppError(409, "REQUEST_NOT_PENDING");
	}

	const result = await prisma.friendships.deleteMany({
		where: {
			id: friendship.id,
			status: "PENDING",
		},
	});
	if (result.count === 0) {
		throw new AppError(409, "REQUEST_NOT_PENDING");
	}

	return { id: friendship.id };
}

async function removeFriendship(id: string, friendshipId: string) {
	const friendship = await prisma.friendships.findUnique({
		where: { id: friendshipId },
	});
	if (!friendship) {
		throw new AppError(404, "FRIENDSHIP_NOT_FOUND");
	}

	if (friendship.user_low_id !== id && friendship.user_high_id !== id) {
		throw new AppError(403, "FORBIDDEN");
	}

	if (friendship.status !== "ACCEPTED") {
		throw new AppError(409, "FRIENDSHIP_NOT_ACCEPTED");
	}

	const result = await prisma.friendships.deleteMany({
		where: {
			id: friendship.id,
			status: "ACCEPTED",
		},
	});
	if (result.count === 0) {
		throw new AppError(404, "FRIENDSHIP_NOT_FOUND");
	}

	return { id: friendship.id };
}

export {
	fetchFriends,
	fetchFriendRequests,
	fetchOutgoingFriendRequests,
	deleteFriendRequest,
	sendFriendRequest,
	acceptFriendRequest,
	rejectFriendRequest,
	removeFriendship,
};
