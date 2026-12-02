import type { Pagination, PaginationQuery } from "./api.types";

export type UserLang = "en" | "ar" | "fr";
export type UserTheme = "light" | "dark" | "system";

export type UserRole = "GUEST" | "USER" | "ORGANIZER" | "ADMIN";

export interface User {
	id: string;
	google_id: string | null;
	email: string;
	hashed_password: string | null;
	username: string | null;
	display_name: string;
	avatar_url: string | null;
	banner_url: string | null;
	bio: string | null;
	location: string | null;
	user_lang: UserLang;
	user_theme: UserTheme;
	user_role: UserRole;
	refresh_token: string | null;
	is_active: boolean;
	created_at: Date;
	updated_at: Date;
}

export type PublicUser = Pick<
	User,
	| "id"
	| "username"
	| "display_name"
	| "avatar_url"
	| "banner_url"
	| "bio"
	| "user_role"
	| "created_at"
>;

export type MeUser = Pick<
	User,
	| "id"
	| "email"
	| "username"
	| "display_name"
	| "avatar_url"
	| "banner_url"
	| "bio"
	| "location"
	| "user_lang"
	| "user_theme"
	| "user_role"
	| "created_at"
	| "updated_at"
>;

export type UpdatedProfile = Partial<Pick<MeUser, "display_name" | "bio" | "location">>;
export type UpdatedPreferences = Partial<Pick<MeUser, "user_lang" | "user_theme">>;
export type UpdatedAvatar = Pick<MeUser, "avatar_url">;
export type UpdatedBanner = Pick<MeUser, "banner_url">;
export type UpdatedUserFields = UpdatedProfile | UpdatedPreferences | UpdatedAvatar | UpdatedBanner;

export interface PreferencesInput {
	userLang?: UserLang;
	userTheme?: UserTheme;
}

export type NewUser = Pick<
	User,
	"id" | "email" | "display_name" | "avatar_url" | "user_role" | "is_active"
>;

export type AdminUserView = Omit<User, "hashed_password" | "refresh_token">;

export type AdminUserDetail = AdminUserView & {
	total_events_created: number | string;
};

export interface UsersQuery extends PaginationQuery {
	q?: string;
}

export interface UsersResponse {
	users: PublicUser[];
	meta: Pagination;
}
