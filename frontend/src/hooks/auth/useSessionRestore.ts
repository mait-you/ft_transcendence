import { useEffect } from "react";

import { refreshSession } from "@/services/authService";
import { fetchMyProfile } from "@/services/userService";
import type { MeUser } from "@/types";
import { setApiToken } from "@/services/api";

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
		const restoreSession = async () => {
			try {
				const { accessToken } = await refreshSession();
				setApiToken(accessToken);
				const user = await fetchMyProfile();
				login(user, accessToken);
			} catch {
				setUser(null);
				setAccessToken(null);
				setApiToken(null);
			} finally {
				setIsLoading(false);
			}
		};
		restoreSession();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
};
