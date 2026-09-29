import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

const MainLayout = ({ children }) => {
	return (
		<div className="min-h-screen flex flex-col">
			<Navbar role="admin" />
			<main className="flex flex-1 flex-col">{children}</main>
			<Footer />
		</div>
	);
};

export default MainLayout;
