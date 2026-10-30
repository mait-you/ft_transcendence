import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

import type { ReactNode } from "react";
import type { UserRole } from "@/types";

import { useAuth } from "@/context/AuthContext";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const { user } = useAuth();
	const role: UserRole = user ? (user.user_role.toLowerCase() as UserRole) : "guest";
	return (
		<div className="min-h-screen flex flex-col">
			<Navbar role={role} />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer role={role} />
		</div>
	);
};

export default MainLayout;
