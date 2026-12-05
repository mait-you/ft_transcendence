import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks";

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
			<h1 className="text-lg font-semibold">{t("OAuthCallback.completingGoogle")}</h1>
		</div>
	);
};

export default OAuthCallback;
