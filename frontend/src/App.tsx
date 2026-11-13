import { Route, Routes } from "react-router-dom";

import { GuestRoute } from "@/components/auth/GuestRoute";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";
import { ROUTES } from "@/constants";
import {
	AdminDashboard,
	BecomeOrganizer,
	Dashboard,
	DesignSystemPreview,
	EventDetails,
	Home,
	Login,
	MyTickets,
	NotFound,
	OAuthCallback,
	Privacy,
	Profile,
	Register,
	Terms,
} from "@/pages";

import { AppProviders } from "./AppProviders";

const App = () => {
	return (
		<AppProviders>
			<MainLayout>
				<Routes>
					<Route path={ROUTES.HOME} element={<Home />} />
					<Route
						path={ROUTES.PROFILE}
						element={
							<ProtectedRoute>
								<Profile />
							</ProtectedRoute>
						}
					/>
					<Route
						path={ROUTES.MY_TICKETS}
						element={
							<ProtectedRoute>
								<MyTickets />
							</ProtectedRoute>
						}
					/>
					<Route
						path={ROUTES.BECOME_ORGANIZER}
						element={
							<ProtectedRoute>
								<BecomeOrganizer />
							</ProtectedRoute>
						}
					/>
					<Route
						path={ROUTES.DASHBOARD}
						element={
							<ProtectedRoute allowedRoles={["ORGANIZER"]}>
								<Dashboard />
							</ProtectedRoute>
						}
					/>
					<Route
						path={ROUTES.ADMIN_DASHBOARD}
						element={
							<ProtectedRoute allowedRoles={["ADMIN"]}>
								<AdminDashboard />
							</ProtectedRoute>
						}
					/>
					<Route path={ROUTES.EVENT_DETAILS} element={<EventDetails />} />
					<Route path={ROUTES.DESIGN_SYSTEM} element={<DesignSystemPreview />} />
					<Route
						path={ROUTES.LOGIN}
						element={
							<GuestRoute>
								<Login />
							</GuestRoute>
						}
					/>
					<Route
						path={ROUTES.SIGNUP}
						element={
							<GuestRoute>
								<Register />
							</GuestRoute>
						}
					/>
					<Route path={ROUTES.AUTH_CALLBACK} element={<OAuthCallback />} />
					<Route path={ROUTES.TERMS} element={<Terms />} />
					<Route path={ROUTES.PRIVACY} element={<Privacy />} />
					<Route path={ROUTES.ERROR} element={<NotFound />} />
				</Routes>
			</MainLayout>
		</AppProviders>
	);
};

export default App;
