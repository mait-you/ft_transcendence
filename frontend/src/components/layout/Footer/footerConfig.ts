import { FaInstagram, FaTwitter } from "react-icons/fa";

import { ROUTES } from "@/constants";
import type { FooterColumn, SocialLink, UserRole } from "@/types";

const footerGridColumns: Record<UserRole, string> = {
	GUEST: "sm:grid-cols-4",
	USER: "sm:grid-cols-5",
	ORGANIZER: "sm:grid-cols-6",
	ADMIN: "sm:grid-cols-6",
};

const footerColumns = (t: (key: string) => string): Record<UserRole, FooterColumn[]> => {
	const platform = {
		title: t("Footer.platform"),
		links: [{ label: t("Footer.discoverEvents"), to: ROUTES.HOME }],
	};

	const account = {
		title: t("Footer.account"),
		links: [{ label: t("Footer.profile"), to: ROUTES.PROFILE }],
	};

	const support = {
		title: t("Footer.support"),
		links: [
			{ label: t("Privacy.title"), to: ROUTES.PRIVACY },
			{ label: t("Terms.title"), to: ROUTES.TERMS },
		],
	};

	const organizer = {
		title: t("Footer.organizer"),
		links: [
			{ label: t("Footer.dashboard"), to: ROUTES.DASHBOARD },
			{ label: t("Footer.createEvent"), to: ROUTES.DASHBOARD_CREATE_EVENT },
		],
	};

	const administration = {
		title: t("Footer.administration"),
		links: [{ label: t("Footer.adminDashboard"), to: ROUTES.ADMIN_DASHBOARD }],
	};

	return {
		GUEST: [
			{
				...platform,
				links: [
					...platform.links,
					{ label: t("Footer.signup"), to: ROUTES.SIGNUP },
					{ label: t("Footer.login"), to: ROUTES.LOGIN },
				],
			},
			support,
		],
		USER: [
			{
				...platform,
				links: [
					...platform.links,
					{ label: t("Footer.becomeOrganizer"), to: ROUTES.BECOME_ORGANIZER },
				],
			},
			{
				...account,
				links: [{ label: t("Footer.myTickets"), to: ROUTES.MY_TICKETS }, ...account.links],
			},
			support,
		],
		ORGANIZER: [platform, organizer, account, support],
		ADMIN: [platform, administration, account, support],
	};
};

const socialLinks = (t: (key: string) => string): SocialLink[] => [
	{
		label: t("Footer.twitter"),
		href: "https://twitter.com",
		icon: FaTwitter,
	},
	{
		label: t("Footer.instagram"),
		href: "https://instagram.com",
		icon: FaInstagram,
	},
];

export { footerColumns, socialLinks, footerGridColumns };
