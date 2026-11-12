import type { IconType } from "react-icons";

interface NavLinkItem {
	label: string;
	to: string;
}

interface FooterColumn {
	title: string;
	links: NavLinkItem[];
}

interface SocialLink {
	label: string;
	href: string;
	icon: IconType;
}

export type { NavLinkItem, FooterColumn, SocialLink };
