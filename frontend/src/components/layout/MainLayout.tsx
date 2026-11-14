import type { ReactNode } from "react";

import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";

interface MainLayoutProps {
	children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
	return (
		<div className="flex min-h-screen flex-col pb-16 md:pb-0">
			<Navbar />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer />
		</div>
	);
};

export default MainLayout;
