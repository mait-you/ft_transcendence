import { useAuth } from "@/hooks";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants";

export const OAuthCallback = () => {
	const { t } = useTranslation();
	const { isAuthenticated, isLoading } = useAuth();
	const navigate = useNavigate();
	useEffect(() => {
		if (!isLoading) {
			if (isAuthenticated) {
				navigate(ROUTES.HOME, { replace: true });
			} else {
				navigate(ROUTES.LOGIN, { replace: true });
			}
		}
	}, [isAuthenticated, isLoading, navigate]);
	return (
		<div className="min-h-screen flex flex-col items-center justify-center">
			{t("auth.oauth.completingGoogle")}
		</div>
	);
};
