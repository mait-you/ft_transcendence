import ROUTES from "./routes";

import { FaTwitter, FaInstagram } from "react-icons/fa";

const footerColumns = [
	{
		title: "Platform",
		links: [
			{ label: "Discover Events", to: ROUTES.HOME },
			{ label: "Become an Organizer", to: ROUTES.BECOME_ORGANIZER },
		],
	},
	{
		title: "Account",
		links: [
			{ label: "My Tickets", to: ROUTES.MY_TICKETS },
			{ label: "Profile", to: ROUTES.PROFILE },
		],
	},
	{
		title: "Support",
		links: [
			{ label: "Help Center", to: "/help" },
			{ label: "Contact", to: "/contact" },
		],
	},
];

const socialLinks = [
	{ label: "Twitter", href: "https://twitter.com", icon: FaTwitter },
	{ label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
];

export { footerColumns, socialLinks };
