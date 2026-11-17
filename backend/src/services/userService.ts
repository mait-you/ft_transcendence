import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import type { User, PublicUser, MeUser } from "../types/user.types.js";
import type {
	UpdateMeInput,
	UpdatePreferencesInput,
	UpdateAvatarInput,
	UpdateBannerInput,
} from "../validations/userValidation.js";

const PUBLIC_USER_SELECT = {
	id: true,
	username: true,
	display_name: true,
	avatar_url: true,
	banner_url: true,
	bio: true,
	location: true,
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

async function fetchAllUsers(): Promise<PublicUser[]> {
	const users = await prisma.users.findMany({
		where: { is_active: true },
		select: PUBLIC_USER_SELECT,
	});
	return users;
}

async function fetchUserById(id: string): Promise<PublicUser | null> {
	const user = await prisma.users.findFirst({
		where: {
			id,
			is_active: true,
		},
		select: PUBLIC_USER_SELECT,
	});
	return user;
}

async function fetchMeById(id: string): Promise<MeUser | null> {
	const userMe = await prisma.users.findUnique({
		where: { id },
		select: ME_USER_SELECT,
	});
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

async function updateMe(id: string, data: UpdateMeInput): Promise<MeUser | null> {
	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				display_name: data.displayName,
				bio: data.bio,
				location: data.location,
			},
			select: ME_USER_SELECT,
		});
		return user;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

async function updatePreferences(id: string, data: UpdatePreferencesInput): Promise<MeUser | null> {
	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				user_lang: data.userLang,
				user_theme: data.userTheme,
			},
			select: ME_USER_SELECT,
		});
		return user;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

async function updateUserAvatar(id: string, data: UpdateAvatarInput): Promise<MeUser | null> {
	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				avatar_url: data.avatarUrl,
			},
			select: ME_USER_SELECT,
		});
		return user;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

async function updateUserBanner(id: string, data: UpdateBannerInput): Promise<MeUser | null> {
	try {
		const user = await prisma.users.update({
			where: { id },
			data: {
				banner_url: data.bannerUrl,
			},
			select: ME_USER_SELECT,
		});
		return user;
	} catch (err: unknown) {
		if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
			return null;
		}
		throw err;
	}
}

export {
	fetchAllUsers,
	fetchUserById,
	fetchMeById,
	checkUserById,
	updateMe,
	updatePreferences,
	updateUserAvatar,
	updateUserBanner,
};
