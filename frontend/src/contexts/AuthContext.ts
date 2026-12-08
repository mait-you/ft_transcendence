import { createContext } from "react";

import type { MeUser, UpdatedUserFields } from "@/types";

interface AuthContextType {
	user: MeUser | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	isLoading?: boolean;
	login: (user: MeUser, token: string) => void;
	logout: () => Promise<void>;
	updateUser: (updatedFields: UpdatedUserFields) => void;
	updateAccessToken: (token: string) => boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);
