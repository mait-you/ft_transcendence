import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import { useAuth } from "@/hooks/auth/useAuth";

import type { ReactNode } from "react";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	const { user } = useAuth();

	return (
		<div className="flex min-h-screen flex-col pb-16 md:pb-0">
			<Navbar user={user} />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer user={user} />
		</div>
	);
};

export default MainLayout;
