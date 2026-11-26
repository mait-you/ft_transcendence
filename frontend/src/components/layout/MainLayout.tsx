import type { ReactNode } from "react";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import { useLocation } from "react-router-dom";
import { ROUTES } from "@/constants";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const location = useLocation();
	const isDashboard =
		location.pathname.startsWith(ROUTES.ADMIN_DASHBOARD) ||
		location.pathname.startsWith(ROUTES.DASHBOARD);

	const isAuthPage =
		location.pathname.startsWith(ROUTES.LOGIN) || location.pathname.startsWith(ROUTES.SIGNUP);
	return (
		<div
			className={`flex min-h-screen flex-col bg-linear-to-br from-surface-sunken via-primary/20 to-surface-raised ${isAuthPage ? "" : "pb-14 md:pb-0"}`}
		>
			{!isAuthPage && <Navbar />}
			<main className="flex flex-1 flex-col">{children}</main>
			{!isDashboard && !isAuthPage && <Footer />}
		</div>
	);
};

export default MainLayout;
