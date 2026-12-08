import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router-dom";

import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";

export const GuestRoute = ({ children }: { children: ReactNode }) => {
	const { t } = useTranslation();
	const { isAuthenticated, isLoading } = useAuth();
	if (isLoading) {
		return <div className="p-8 text-center text-text-secondary">{t("GuestRoute.loading")}</div>;
	}
	if (isAuthenticated) {
		return <Navigate to={ROUTES.HOME} replace />;
	}
	return <>{children}</>;
};
