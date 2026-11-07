import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ROUTES } from "@/constants";

import MainLayout from "@/components/layout/MainLayout";

import { AuthProvider } from "@/contexts/AuthProvider";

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
	Register,
	OAuthCallback,
	Terms,
	Privacy,
} from "@/pages";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

import { GuestRoute } from "@/components/auth/GuestRoute";

const App = () => {
	return (
		<BrowserRouter>
			<AuthProvider>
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
								<ProtectedRoute allowedRoles={["organizer"]}>
									<Dashboard />
								</ProtectedRoute>
							}
						/>
						<Route
							path={ROUTES.ADMIN_DASHBOARD}
							element={
								<ProtectedRoute allowedRoles={["admin"]}>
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
			</AuthProvider>
		</BrowserRouter>
	);
};

export default App;
