import { type ReactNode, useCallback, useRef, useState } from "react";

import { useSessionRestore } from "@/hooks/auth/useSessionRestore";
import { logoutUser } from "@/services/authService";
import type { MeUser, UpdatedUserFields } from "@/types";

import { AuthContext } from "./AuthContext";
import { setApiToken } from "@/services/api";

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<MeUser | null>(null);
	const [accessToken, setAccessToken] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [sessionId, setSessionId] = useState<number | null>(null);
	const sessionCounterRef = useRef(0);
	const activeSessionIdRef = useRef<number | null>(null);

	const updateAccessToken = useCallback((token: string) => {
		if (activeSessionIdRef.current === null) {
			return false;
		}
		setAccessToken(token);
		setApiToken(token);
		return true;
	}, []);

	const login = (u: MeUser, token: string) => {
		const nextSessionId = ++sessionCounterRef.current;
		activeSessionIdRef.current = nextSessionId;
		setSessionId(nextSessionId);
		setUser(u);
		setAccessToken(token);
		localStorage.setItem("eventra_has_session", "1");
	};

	const logout = async () => {
		activeSessionIdRef.current = null;
		setSessionId(null);
		try {
			await logoutUser();
		} catch {
			// Ignore backend failure
		} finally {
			activeSessionIdRef.current = null;
			setSessionId(null);
			setUser(null);
			setAccessToken(null);
			setApiToken(null);
			localStorage.removeItem("eventra_has_session");
		}
	};

	const updateUser = (updatedFields: UpdatedUserFields) => {
		if (sessionId === null || activeSessionIdRef.current !== sessionId) {
			return;
		}
		setUser((prev) => (prev ? { ...prev, ...updatedFields } : null));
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
				updateUser,
				updateAccessToken,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
