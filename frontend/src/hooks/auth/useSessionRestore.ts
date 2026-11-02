import type { MeUser } from "@/types";
import { useEffect } from "react";
import { refreshSession, getMe } from "@/services/authService";

interface UseSessionRestoreOptions {
	login: (user: MeUser, token: string) => void;
	setUser: (user: MeUser | null) => void;
	setAccessToken: (token: string | null) => void;
	setIsLoading: (loading: boolean) => void;
}

export const useSessionRestore = ({
	login,
	setUser,
	setAccessToken,
	setIsLoading,
}: UseSessionRestoreOptions) => {
	useEffect(() => {
		const IsLoggedIn = localStorage.getItem("is_logged_in") === "true";
		if (!IsLoggedIn) {
			setUser(null);
			setAccessToken(null);
			setIsLoading(false);
			return;
		}
		const restoreSession = async () => {
			try {
				const { accessToken } = await refreshSession();
				const user = await getMe(accessToken);
				login(user, accessToken);
			} catch {
				setUser(null);
				setAccessToken(null);
				localStorage.removeItem("is_logged_in");
			} finally {
				setIsLoading(false);
			}
		};
		restoreSession();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
};
