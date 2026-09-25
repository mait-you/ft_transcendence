import { BrowserRouter, Routes, Route } from "react-router-dom";

import ROUTES from "./constants/routes";

import Home from "./pages/Home";
import Profile from "./pages/Profile.jsx";
import MyTickets from "./pages/MyTickets.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import NotFound from "./pages/errors/NotFound.jsx";

import MainLayout from "./components/layout/MainLayout.jsx";

const App = () => {
	return (
		<BrowserRouter>
			<MainLayout>
				<Routes>
					<Route path={ROUTES.HOME} element={<Home />} />
					<Route path={ROUTES.PROFILE} element={<Profile />} />
					<Route path={ROUTES.MY_TICKETS} element={<MyTickets />} />
					<Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
					<Route
						path={ROUTES.ADMIN_DASHBOARD}
						element={<AdminDashboard />}
					/>
					<Route path="*" element={<NotFound />} />
				</Routes>
			</MainLayout>
		</BrowserRouter>
	);
};

export default App;
