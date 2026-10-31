import type { MeUser } from "@/types";
import { createContext, useContext, type ReactNode, useState, useEffect } from "react";
import api from "@/services/api";

interface AuthContextType {
	user: MeUser | null;
	accessToken: string | null;
	isAuthenticated: boolean;
	isLoading?: boolean;
	login: (user: MeUser, token: string) => void;
	logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<MeUser | null>(null);
	const [accessToken, setAccessToken] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	const login = (u: MeUser, token: string) => {
		setUser(u);
		setAccessToken(token);
	};

	const logout = async () => {
		try {
			await api.post("/api/auth/logout");
		} finally {
			setUser(null);
			setAccessToken(null);
		}
	};

	useEffect(() => {
		const restoreSession = async () => {
			try {
				const res = await api.post("/api/auth/refresh", {});
				const { accessToken } = res.data;
				console.log(` access token from refresh token: ${accessToken}`);
				const userRes = await api.get("/api/users/me", {
					headers: { Authorization: `Bearer ${accessToken}` },
				});
				const user = userRes.data.data;
				login(user, accessToken);
			} catch {
				setUser(null);
				setAccessToken(null);
			} finally {
				setIsLoading(false);
			}
		};
		restoreSession();
	}, []);

	return (
		<AuthContext.Provider
			value={{ user, accessToken, isAuthenticated: !!user, isLoading, login, logout }}
		>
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
