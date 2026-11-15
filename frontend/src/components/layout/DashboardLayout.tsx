import type { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Outlet } from "react-router-dom";

export interface NavItem {
	to: string;
	label: string;
	icon?: ReactNode;
}

interface DashboardLayoutProps {
	links: NavItem[];
}

const DashboardLayout = ({ links }: DashboardLayoutProps) => {
	return (
		<div className="flex flex-1">
			<Sidebar links={links} />
			<div className="flex-1 bg-surface-sunken p-6 md:p-8">
				<Outlet />
			</div>
		</div>
	);
};

export default DashboardLayout;
