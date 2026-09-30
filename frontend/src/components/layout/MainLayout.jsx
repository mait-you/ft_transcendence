import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

const user = { role: "guest" };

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
