import type { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";

export interface NavItem {
	to: string;
	label: string;
	icon?: ReactNode;
}

interface DashboardLayoutProps {
	children: ReactNode;
	links: NavItem[];
}

const DashboardLayout = ({ children, links }: DashboardLayoutProps) => {
	return (
		<div className="flex min-h-[calc(100vh-60px)]">
			<Sidebar links={links} />
			<div className="flex-1 bg-surface-sunken p-6 md:p-8">{children}</div>
		</div>
	);
};

export default DashboardLayout;
