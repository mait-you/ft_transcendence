import { type ReactNode, useState } from "react";

import { useSessionRestore } from "@/hooks/auth/useSessionRestore";
import { logoutUser } from "@/services/authService";
import type { MeUser } from "@/types";

import { AuthContext } from "./AuthContext";
import { setApiToken } from "@/services/api";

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
			await logoutUser();
		} catch {
			// Ignore backend failure
		} finally {
			setUser(null);
			setAccessToken(null);
			setApiToken(null);
		}
	};

	useSessionRestore({ login, setUser, setAccessToken, setIsLoading });

	return (
		<AuthContext.Provider
			value={{
				user,
				accessToken,
				isAuthenticated: !!user,
				isLoading,
				login,
				logout,
				updateUser: setUser,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
