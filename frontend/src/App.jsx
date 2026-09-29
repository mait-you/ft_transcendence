import { BrowserRouter, Routes, Route } from "react-router-dom";

import ROUTES from "./constants/routes";

import Home from "@/pages/Home";
import Profile from "@/pages/user/Profile";
import MyTickets from "@/pages/user/MyTickets";
import BecomeOrganizer from "@/pages/user/BecomeOrganizer";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import Dashboard from "@/pages/organizer/Dashboard";
import NotFound from "@/pages/errors/NotFound";
import MainLayout from "@/components/layout/MainLayout";

const App = () => {
	return (
		<BrowserRouter>
			<MainLayout>
				<Routes>
					<Route path={ROUTES.HOME} element={<Home />} />
					<Route path={ROUTES.PROFILE} element={<Profile />} />
					<Route path={ROUTES.MY_TICKETS} element={<MyTickets />} />
					<Route path={ROUTES.BECOME_ORGANIZER} element={<BecomeOrganizer />} />
					<Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
					<Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</MainLayout>
		</BrowserRouter>
	);
};

export default App;
