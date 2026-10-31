import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/constants";
import type { UserRole } from "@/types";

interface ProtectedRouteProps {
	children: ReactNode;
	allowedRoles?: UserRole[];
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
	const { isLoading, user, isAuthenticated } = useAuth();
	const location = useLocation();

	if (isLoading) {
		return <div className="p-8 text-center text-text-secondary">Loading...</div>;
	}

	if (!isAuthenticated) {
		return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace={true} />;
	}

	if (allowedRoles && user) {
		const userRole = user.user_role.toLowerCase() as UserRole;
		if (!allowedRoles.includes(userRole)) {
			return <Navigate to={ROUTES.HOME} replace={true} />;
		}
	}

	return <>{children}</>;
};
