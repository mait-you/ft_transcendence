import { BrowserRouter, Routes, Route } from "react-router-dom";

import ROUTES from "./constants/routes";

import MainLayout from "@/components/layout/MainLayout";

import Home from "@/pages/Home";
import Profile from "@/pages/user/Profile";
import MyTickets from "@/pages/user/MyTickets";
import BecomeOrganizer from "@/pages/user/BecomeOrganizer";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import Dashboard from "@/pages/organizer/Dashboard";
import EventDetails from "@/pages/events/EventDetails";
import DesignSystemPreview from "@/pages/DesignSystemPreview";
import NotFound from "@/pages/errors/NotFound";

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
					<Route path={ROUTES.EVENT_DETAILS} element={<EventDetails />} />
					<Route path={ROUTES.DESIGN_SYSTEM} element={<DesignSystemPreview />} />
					<Route path={ROUTES.ERROR} element={<NotFound />} />
				</Routes>
			</MainLayout>
		</BrowserRouter>
	);
};

export default App;
