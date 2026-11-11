import type { ReactNode } from "react";
import { useAuth } from "@/hooks";
import { Navigate } from "react-router-dom";
import { ROUTES } from "@/constants";

export const GuestRoute = ({ children }: { children: ReactNode }) => {
	const { isAuthenticated, isLoading } = useAuth();
	if (isLoading) {
		return <div className="p-8 text-center text-text-secondary">Loading...</div>;
	}
	if (isAuthenticated) {
		return <Navigate to={ROUTES.HOME} replace />;
	}
	return <>{children}</>;
};
