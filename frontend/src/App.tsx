import { Route, Routes } from "react-router-dom";
import { GuestRoute } from "@/components/auth/GuestRoute";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { organizerLinks } from "@/components/layout/organizerNavConfig";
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
import DashboardLayout from "./components/layout/DashboardLayout";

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
						element={
							<ProtectedRoute allowedRoles={["ORGANIZER"]}>
								<DashboardLayout links={organizerLinks} />
							</ProtectedRoute>
						}
					>
						<Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
						<Route
							path={ROUTES.DASHBOARD_MY_EVENTS}
							element={
								<h1
									className="text-2xl
						font-bold"
								>
									My Events List
								</h1>
							}
						/>
						<Route
							path={ROUTES.DASHBOARD_CREATE_EVENT}
							element={<h1 className="text-2xl font-bold">Create Event Page</h1>}
						/>
						<Route
							path={ROUTES.DASHBOARD_MY_TICKETS}
							element={<h1 className="text-2xl font-bold">Organizer Tickets Page</h1>}
						/>
					</Route>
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
