import type { ReactNode } from "react";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import { useAuth } from "@/hooks/auth/useAuth";
import { useLocation } from "react-router-dom";
import { ROUTES } from "@/constants";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const { user } = useAuth();
	const location = useLocation();
	const isDashboard =
		location.pathname.startsWith(ROUTES.ADMIN_DASHBOARD) ||
		location.pathname.startsWith(ROUTES.DASHBOARD);
	return (
		<div className="flex min-h-screen flex-col pb-16 md:pb-0">
			<Navbar user={user} />
			<main className="flex flex-1 flex-col">{children}</main>
			{!isDashboard && <Footer user={user} />}
		</div>
	);
};

export default MainLayout;
