import { FaTwitter, FaInstagram } from "react-icons/fa";
import i18n from "@/i18n";
import { ROUTES } from "@/constants";

import type { UserRole, FooterColumn, SocialLink } from "@/types";

const footerGridColumns: Record<UserRole, string> = {
	guest: "sm:grid-cols-4",
	user: "sm:grid-cols-5",
	organizer: "sm:grid-cols-6",
	admin: "sm:grid-cols-6",
};

const footerColumns = (): Record<UserRole, FooterColumn[]> => ({
	guest: [
		{
			title: i18n.t("footer.columns.platform"),
			links: [
				{ label: i18n.t("footer.links.discoverEvents"), to: ROUTES.HOME },
				{ label: i18n.t("navigation.signup"), to: ROUTES.SIGNUP },
				{ label: i18n.t("navigation.login"), to: ROUTES.LOGIN },
			],
		},
		{
			title: i18n.t("footer.columns.support"),
			links: [
				{ label: i18n.t("footer.links.helpCenter"), to: ROUTES.HELP },
				{ label: i18n.t("footer.links.contact"), to: ROUTES.CONTACT },
			],
		},
	],

	user: [
		{
			title: i18n.t("footer.columns.platform"),
			links: [
				{ label: i18n.t("footer.links.discoverEvents"), to: ROUTES.HOME },
				{ label: i18n.t("footer.links.becomeOrganizer"), to: ROUTES.BECOME_ORGANIZER },
			],
		},
		{
			title: i18n.t("footer.columns.account"),
			links: [
				{ label: i18n.t("navigation.myTickets"), to: ROUTES.MY_TICKETS },
				{ label: i18n.t("navigation.profile"), to: ROUTES.PROFILE },
			],
		},
		{
			title: i18n.t("footer.columns.support"),
			links: [
				{ label: i18n.t("footer.links.helpCenter"), to: ROUTES.HELP },
				{ label: i18n.t("footer.links.contact"), to: ROUTES.CONTACT },
			],
		},
	],

	organizer: [
		{
			title: i18n.t("footer.columns.platform"),
			links: [{ label: i18n.t("footer.links.discoverEvents"), to: ROUTES.HOME }],
		},
		{
			title: i18n.t("footer.columns.organizer"),
			links: [
				{ label: i18n.t("navigation.dashboard"), to: ROUTES.DASHBOARD },
				{ label: i18n.t("navigation.createEvent"), to: ROUTES.CREATE_EVENT },
			],
		},
		{
			title: i18n.t("footer.columns.account"),
			links: [{ label: i18n.t("navigation.profile"), to: ROUTES.PROFILE }],
		},
		{
			title: i18n.t("footer.columns.support"),
			links: [
				{ label: i18n.t("footer.links.helpCenter"), to: ROUTES.HELP },
				{ label: i18n.t("footer.links.contact"), to: ROUTES.CONTACT },
			],
		},
	],

	admin: [
		{
			title: i18n.t("footer.columns.platform"),
			links: [{ label: i18n.t("footer.links.discoverEvents"), to: ROUTES.HOME }],
		},
		{
			title: i18n.t("footer.columns.administration"),
			links: [
				{
					label: i18n.t("navigation.adminDashboard"),
					to: ROUTES.ADMIN_DASHBOARD,
				},
			],
		},
		{
			title: i18n.t("footer.columns.account"),
			links: [{ label: i18n.t("navigation.profile"), to: ROUTES.PROFILE }],
		},
		{
			title: i18n.t("footer.columns.support"),
			links: [
				{ label: i18n.t("footer.links.helpCenter"), to: ROUTES.HELP },
				{ label: i18n.t("footer.links.contact"), to: ROUTES.CONTACT },
			],
		},
	],
});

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
