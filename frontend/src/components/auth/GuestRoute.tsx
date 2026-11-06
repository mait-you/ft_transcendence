import type { ReactNode } from "react";
import { useAuth } from "@/hooks";
import { Navigate } from "react-router-dom";
import { ROUTES } from "@/constants";

export const GuestRoute = ({ children }: { children: ReactNode }) => {
	const { isAuthenticated, isLoading } = useAuth();
	if (isLoading) {
		return null;
	}
	if (isAuthenticated) {
		return <Navigate to={ROUTES.HOME} replace />;
	}
	return <>${children}</>;
};
