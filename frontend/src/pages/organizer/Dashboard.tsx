import DashboardLayout, { type NavItem } from "@/components/layout/DashboardLayout";
import { ROUTES } from "@/constants";
import { RxDashboard } from "react-icons/rx";

export const Dashboard = () => {
	const organizerLinks: NavItem[] = [
		{
			to: ROUTES.DASHBOARD,
			label: "overiew",
			icon: <RxDashboard className="size-5" />,
		},
		{
			to: "my-events",
			label: "my events",
			icon: <RxDashboard className="size-5" />,
		},
		{
			to: "create-event",
			label: "create event",
			icon: <RxDashboard className="size-5" />,
		},
		{
			to: "my-tickets",
			label: "my tickets",
			icon: <RxDashboard className="size-5" />,
		},
	];
	return (
		<DashboardLayout links={organizerLinks}>
			<h1 className="text-2xl font-bold">Dashboard content</h1>
		</DashboardLayout>
	);
};

export default Dashboard;
