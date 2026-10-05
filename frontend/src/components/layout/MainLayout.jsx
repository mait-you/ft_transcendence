import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

// TODO: Replace hardcoded user role with authenticated user
const user = { role: "user" };

const MainLayout = ({ children }) => {
	return (
		<div className="min-h-screen flex flex-col">
			<Navbar role={user.role} />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer role={user.role} />
		</div>
	);
};

export default MainLayout;
