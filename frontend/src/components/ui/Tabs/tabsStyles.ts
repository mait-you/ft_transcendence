import { tabsVariants, tv, type VariantProps } from "@heroui/react";

export const tabsStyles = tv({
	extend: tabsVariants,

	slots: {
		base: "tabs",
		scrollNext: "tabs__list-container__scroll-next",
		scrollPrev: "tabs__list-container__scroll-prev",
		scroller: "tabs__list-container__scroller",
		separator: "tabs__separator",
		tab: "tabs__tab",
		tabIndicator: "tabs__indicator",
		tabList: "tabs__list",
		tabListContainer: "tabs__list-container",
		tabPanel: "tabs__panel",
	},

	variants: {
		variant: {
			tertiary: { base: tabsVariants.variants.variant.secondary.base },
			ghost: { base: tabsVariants.variants.variant.secondary.base },
		},
		size: {
			sm: { tab: "min-h-7 px-2 text-xs" },
			md: { tab: "min-h-9 px-3 text-sm" },
			lg: { tab: "min-h-11 px-4 text-base" },
		},
		radius: {
			sm: { tabListContainer: "rounded-sm", tabIndicator: "rounded-sm" },
			md: { tabListContainer: "rounded-md", tabIndicator: "rounded-md" },
			lg: { tabListContainer: "rounded-lg", tabIndicator: "rounded-lg" },
			full: { tabListContainer: "rounded-full", tabIndicator: "rounded-full" },
		},

		fullWidth: {
			true: { base: "w-full", list: "w-full", tab: "flex-1" },
		},
	},

	defaultVariants: {
		size: "md",
		radius: "md",
		variant: "primary",
	},
});

export type TabsVariants = VariantProps<typeof tabsStyles>;
