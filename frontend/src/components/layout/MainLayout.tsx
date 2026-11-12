import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import { useAuth } from "@/hooks/auth/useAuth";

import type { ReactNode } from "react";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const { user } = useAuth();

	// const signedInUser = isAuthenticated ? user : null;
	// const userRole = signedInUser?.user_role ?? "GUEST";

	return (
		<div className="min-h-screen flex flex-col">
			<Navbar user={user} />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer user={user} />
		</div>
	);
};

export default MainLayout;
