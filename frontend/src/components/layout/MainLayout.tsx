import type { ReactNode } from "react";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const { t } = useTranslation();
	const location = useLocation().pathname;
	const isAuthPage = location.startsWith(ROUTES.LOGIN) || location.startsWith(ROUTES.SIGNUP);
	const isDashboard =
		location.startsWith(ROUTES.ADMIN_DASHBOARD) || location.startsWith(ROUTES.DASHBOARD);

	return (
		<div className={`flex min-h-screen flex-col ${isAuthPage ? "" : "pb-14 md:pb-0"}`}>
			{!isAuthPage && (
				<a
					href="#main-content"
					className="sr-only rounded-md bg-surface-raised px-4 py-2 text-sm font-medium text-default shadow-raised focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-tooltip"
				>
					{t("A11y.skipToContent")}
				</a>
			)}
			{!isAuthPage && <Navbar />}
			<main
				id="main-content"
				tabIndex={-1}
				className="relative isolate flex flex-1 flex-col
				pattern-grid-xl bg-position-[-1px_-6px]
				before:absolute before:inset-0 before:-z-10 before:bg-linear-to-t
				before:from-surface before:from-30%
				before:via-surface/95 before:via-80%
				before:to-surface/80 before:to-130%"
			>
				{children}
			</main>
			{!isDashboard && !isAuthPage && <Footer />}
		</div>
	);
};

export default MainLayout;
