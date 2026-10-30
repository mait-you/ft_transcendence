import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ROUTES } from "@/constants";

import MainLayout from "@/components/layout/MainLayout";

import { AuthProvider } from "@/context/AuthContext";

import {
	Home,
	Profile,
	MyTickets,
	BecomeOrganizer,
	AdminDashboard,
	Dashboard,
	EventDetails,
	DesignSystemPreview,
	NotFound,
	Login,
} from "@/pages";

const App = () => {
	return (
		<BrowserRouter>
			<AuthProvider>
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
						<Route path={ROUTES.LOGIN} element={<Login />} />
						<Route path={ROUTES.ERROR} element={<NotFound />} />
					</Routes>
				</MainLayout>
			</AuthProvider>
		</BrowserRouter>
	);
};

export default App;
