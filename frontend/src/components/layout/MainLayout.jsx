import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';

function MainLayout({ children }) {
	return (
		<div>
			<Navbar role="guset" />
			<main>{children}</main>
			<Footer />
		</div>
	);
}

export default MainLayout;
