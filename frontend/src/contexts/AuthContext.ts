import type { MeUser } from "@/types";
import { createContext } from "react";

interface AuthContextType {
	user: MeUser | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	isLoading?: boolean;
	login: (user: MeUser, token: string) => void;
	logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
