import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import type {
	User,
	PublicUser,
	MeUser,
	UpdatedProfile,
	UpdatedPreferences,
	UpdatedAvatar,
	UpdatedBanner,
} from "../types/user.types.js";
import { AppError } from "../utils/errors.js";
import { prepareImage, removeImage, saveImage } from "../utils/image.js";
import type { PaginationQueryInput } from "../validations/globalValidation.js";
import type { UpdateMeInput, UpdatePreferencesInput } from "../validations/userValidation.js";

const PUBLIC_USER_SELECT = {
	id: true,
	username: true,
	display_name: true,
	avatar_url: true,
	banner_url: true,
	bio: true,
	user_role: true,
	created_at: true,
} as const;

const ME_USER_SELECT = {
	id: true,
	email: true,
	username: true,
	display_name: true,
	avatar_url: true,
	banner_url: true,
	bio: true,
	location: true,
	user_lang: true,
	user_theme: true,
	user_role: true,
	created_at: true,
	updated_at: true,
} as const;

async function fetchAllUsers({
	page,
	limit,
	excludeUserId,
}: PaginationQueryInput & { excludeUserId?: string }): Promise<{
	users: PublicUser[];
	pageCount: number;
	totalCount: number;
}> {
	const [users, meta] = await prisma.users
		.paginate({
			where: {
				is_active: true,
				...(excludeUserId ? { id: { not: excludeUserId } } : {}),
			},
			orderBy: { created_at: "desc" },
			select: PUBLIC_USER_SELECT,
		})
		.withPages({
			page,
			limit,
			includePageCount: true,
		});

	return {
		users,
		pageCount: meta.pageCount,
		totalCount: meta.totalCount,
	};
}

async function searchUsers({
	page,
	limit,
	q,
	excludeUserId,
}: PaginationQueryInput & { q: string; excludeUserId?: string }): Promise<{
	users: PublicUser[];
	pageCount: number;
	totalCount: number;
}> {
	const [users, meta] = await prisma.users
		.paginate({
			where: {
				is_active: true,
				...(excludeUserId ? { id: { not: excludeUserId } } : {}),
				OR: [
					{ display_name: { contains: q, mode: "insensitive" } },
					{ username: { contains: q, mode: "insensitive" } },
				],
			},
			orderBy: { created_at: "desc" },
			select: PUBLIC_USER_SELECT,
		})
		.withPages({
			page,
			limit,
			includePageCount: true,
		});

	return {
		users,
		pageCount: meta.pageCount,
		totalCount: meta.totalCount,
	};
}

async function fetchUserById(id: string): Promise<PublicUser> {
	const user = await prisma.users.findFirst({
		where: {
			id,
			is_active: true,
		},
		select: PUBLIC_USER_SELECT,
	});
	if (!user) {
		throw new AppError(404, "User not found", "USER_NOT_FOUND");
	}
	return user;
}

async function fetchMeById(id: string): Promise<MeUser> {
	const userMe = await prisma.users.findUnique({
		where: { id },
		select: ME_USER_SELECT,
	});
	if (!userMe) {
		throw new AppError(404, "User not found", "USER_NOT_FOUND");
	}
	return userMe;
}

async function checkUserById(
	id: string,
): Promise<Pick<User, "id" | "is_active" | "user_role"> | null> {
	const user = await prisma.users.findUnique({
		where: { id },
		select: {
			id: true,
			is_active: true,
			user_role: true,
		},
	});
	return user;
}

async function updateMe(id: string, data: UpdateMeInput): Promise<UpdatedProfile> {
	try {
		return await prisma.users.update({
			where: { id },
			data: {
				display_name: data.displayName,
				bio: data.bio,
				location: data.location,
			},
			select: {
				...(data.displayName !== undefined && { display_name: true }),
				...(data.bio !== undefined && { bio: true }),
				...(data.location !== undefined && { location: true }),
			},
		});
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			throw new AppError(404, "User not found", "USER_NOT_FOUND");
		}
		throw err;
	}
}

async function updatePreferences(
	id: string,
	data: UpdatePreferencesInput,
): Promise<UpdatedPreferences> {
	try {
		return await prisma.users.update({
			where: { id },
			data: {
				user_lang: data.userLang,
				user_theme: data.userTheme,
			},
			select: {
				...(data.userLang !== undefined && { user_lang: true }),
				...(data.userTheme !== undefined && { user_theme: true }),
			},
		});
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			throw new AppError(404, "User not found", "USER_NOT_FOUND");
		}
		throw err;
	}
}

async function updateUserAvatar(id: string, fileBuffer: Buffer): Promise<UpdatedAvatar> {
	const existingUser = await prisma.users.findUnique({
		where: { id },
		select: { avatar_url: true },
	});
	if (!existingUser) {
		throw new AppError(404, "User not found", "USER_NOT_FOUND");
	}

	const processedBuffer = await prepareImage(fileBuffer, "avatar");
	const avatarUrl = await saveImage(processedBuffer, "avatar");

	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				avatar_url: avatarUrl,
			},
			select: { avatar_url: true },
		});
		await removeImage(existingUser.avatar_url, "avatar");
		return user;
	} catch (err: unknown) {
		await removeImage(avatarUrl, "avatar");
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			throw new AppError(404, "User not found", "USER_NOT_FOUND");
		}
		throw err;
	}
}

async function removeUserAvatar(id: string): Promise<UpdatedAvatar> {
	const existingUser = await prisma.users.findUnique({
		where: { id },
		select: { avatar_url: true },
	});
	if (!existingUser) {
		throw new AppError(404, "User not found", "USER_NOT_FOUND");
	}

	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				avatar_url: null,
			},
			select: { avatar_url: true },
		});
		await removeImage(existingUser.avatar_url, "avatar");
		return user;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			throw new AppError(404, "User not found", "USER_NOT_FOUND");
		}
		throw err;
	}
}

async function updateUserBanner(id: string, fileBuffer: Buffer): Promise<UpdatedBanner> {
	const existingUser = await prisma.users.findUnique({
		where: { id },
		select: { banner_url: true },
	});
	if (!existingUser) {
		throw new AppError(404, "User not found", "USER_NOT_FOUND");
	}

	const processedBuffer = await prepareImage(fileBuffer, "banner");
	const bannerUrl = await saveImage(processedBuffer, "banner");

	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				banner_url: bannerUrl,
			},
			select: { banner_url: true },
		});
		await removeImage(existingUser.banner_url, "banner");
		return user;
	} catch (err: unknown) {
		await removeImage(bannerUrl, "banner");
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			throw new AppError(404, "User not found", "USER_NOT_FOUND");
		}
		throw err;
	}
}

async function removeUserBanner(id: string): Promise<UpdatedBanner> {
	const existingUser = await prisma.users.findUnique({
		where: { id },
		select: { banner_url: true },
	});
	if (!existingUser) {
		throw new AppError(404, "User not found", "USER_NOT_FOUND");
	}

	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				banner_url: null,
			},
			select: { banner_url: true },
		});
		await removeImage(existingUser.banner_url, "banner");
		return user;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			throw new AppError(404, "User not found", "USER_NOT_FOUND");
		}
		throw err;
	}
}

export {
	fetchAllUsers,
	searchUsers,
	fetchUserById,
	fetchMeById,
	checkUserById,
	updateMe,
	updatePreferences,
	updateUserAvatar,
	removeUserAvatar,
	updateUserBanner,
	removeUserBanner,
};
