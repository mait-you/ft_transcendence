import type { MeUser } from "@/types";
import { type ReactNode, useState } from "react";
import { useSessionRestore } from "@/hooks/auth/useSessionRestore";
import { logoutUser } from "@/services/authService";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<MeUser | null>(null);
	const [accessToken, setAccessToken] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	const login = (u: MeUser, token: string) => {
		setUser(u);
		setAccessToken(token);
		localStorage.setItem("is_logged_in", "true");
	};

	const logout = async () => {
		try {
			await logoutUser();
		} catch {
			// Ignore backend failure
		} finally {
			setUser(null);
			setAccessToken(null);
			localStorage.removeItem("is_logged_in");
		}
	};

	useSessionRestore({ login, setUser, setAccessToken, setIsLoading });

	return (
		<AuthContext.Provider
			value={{ user, accessToken, isAuthenticated: !!user, isLoading, login, logout }}
		>
			{children}
		</AuthContext.Provider>
	);
}
