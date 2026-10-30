import type { MeUser } from "@/types";
import { createContext, useContext, type ReactNode, useState } from "react";

interface AuthContextType {
	user: MeUser | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	isLoading?: boolean;
	login: (user: MeUser, token: string) => void;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<MeUser | null>(null);
	const [accessToken, setAccessToken] = useState<string | null>(null);

	const login = (u: MeUser, token: string) => {
		setUser(u);
		setAccessToken(token);
	};
	const logout = () => {
		setUser(null);
		setAccessToken(null);
	};

	return (
		<AuthContext.Provider value={{ user, accessToken, isAuthenticated: !!user, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};
