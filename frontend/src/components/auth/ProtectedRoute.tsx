import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/auth/useAuth";
import { ROUTES } from "@/constants";
import type { UserRole } from "@/types";

interface ProtectedRouteProps {
	children: ReactNode;
	allowedRoles?: UserRole[];
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
	const { t } = useTranslation();
	const { isLoading, user, isAuthenticated } = useAuth();
	const location = useLocation();

	if (isLoading) {
		return <div className="p-8 text-center text-secondary">{t("common.loading")}</div>;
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
