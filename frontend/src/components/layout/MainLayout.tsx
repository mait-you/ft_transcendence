import type { ReactNode } from "react";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	return (
		<div className="flex min-h-screen flex-col bg-linear-to-br from-surface-sunken via-primary/20 to-surface-raised pb-14 md:pb-0">
			<Navbar />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer />
		</div>
	);
};

export default MainLayout;
