import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ROUTES from './constants/routes';

// Pages
import Home from './pages/Home';
import Profile from './pages/Profile.jsx';
import MyTickets from './pages/MyTickets.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NotFound from './pages/errors/NotFound.jsx';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path={ROUTES.HOME} element={<Home />} />
				<Route path={ROUTES.PROFILE} element={<Profile />} />
				<Route path={ROUTES.MY_TICKETS} element={<MyTickets />} />
				<Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
				<Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</BrowserRouter>
	);
}

// App = routing map

export default App;
