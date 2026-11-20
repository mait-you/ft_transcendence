import { createContext } from "react";

import type { MeUser } from "@/types";

interface AuthContextType {
	user: MeUser | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	isLoading?: boolean;
	login: (user: MeUser, token: string) => void;
	logout: () => Promise<void>;
	updateUser: (user: MeUser) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
