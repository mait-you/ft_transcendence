import { FaTwitter, FaInstagram } from "react-icons/fa";
import i18n from "@/i18n";
import { ROUTES } from "@/constants";

import type { UserRole, FooterColumn, SocialLink } from "@/types";

const footerGridColumns: Record<UserRole, string> = {
	GUEST: "sm:grid-cols-4",
	USER: "sm:grid-cols-5",
	ORGANIZER: "sm:grid-cols-6",
	ADMIN: "sm:grid-cols-6",
};

const footerColumns = (): Record<UserRole, FooterColumn[]> => {
	const platform = {
		title: i18n.t("footer.columns.platform"),
		links: [{ label: i18n.t("footer.links.discoverEvents"), to: ROUTES.HOME }],
	};

	const account = {
		title: i18n.t("footer.columns.account"),
		links: [{ label: i18n.t("navigation.profile"), to: ROUTES.PROFILE }],
	};

	const support = {
		title: i18n.t("footer.columns.support"),
		links: [
			{ label: i18n.t("footer.links.helpCenter"), to: ROUTES.HELP },
			{ label: i18n.t("footer.links.contact"), to: ROUTES.CONTACT },
		],
	};

	const organizer = {
		title: i18n.t("footer.columns.ORGANIZER"),
		links: [
			{ label: i18n.t("navigation.dashboard"), to: ROUTES.DASHBOARD },
			{ label: i18n.t("navigation.createEvent"), to: ROUTES.CREATE_EVENT },
		],
	};

	const administration = {
		title: i18n.t("footer.columns.administration"),
		links: [{ label: i18n.t("navigation.adminDashboard"), to: ROUTES.ADMIN_DASHBOARD }],
	};

	return {
		GUEST: [
			{
				...platform,
				links: [
					...platform.links,
					{ label: i18n.t("navigation.signup"), to: ROUTES.SIGNUP },
					{ label: i18n.t("navigation.login"), to: ROUTES.LOGIN },
				],
			},
			support,
		],
		USER: [
			{
				...platform,
				links: [
					...platform.links,
					{ label: i18n.t("footer.links.becomeOrganizer"), to: ROUTES.BECOME_ORGANIZER },
				],
			},
			{
				...account,
				links: [
					{ label: i18n.t("navigation.myTickets"), to: ROUTES.MY_TICKETS },
					...account.links,
				],
			},
			support,
		],
		ORGANIZER: [platform, organizer, account, support],
		ADMIN: [platform, administration, account, support],
	};
};

const socialLinks = (): SocialLink[] => [
	{
		label: i18n.t("footer.social.twitter"),
		href: "https://twitter.com",
		icon: FaTwitter,
	},
	{
		label: i18n.t("footer.social.instagram"),
		href: "https://instagram.com",
		icon: FaInstagram,
	},
];

export { footerColumns, socialLinks, footerGridColumns };
