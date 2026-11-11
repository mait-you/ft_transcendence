import { tabsVariants, tv, type VariantProps } from "@heroui/react";

export const tabsStyles = tv({
	defaultVariants: {
		variant: "primary",
		size: "md",
		radius: "md",
	},

	slots: tabsVariants.slots,

	variants: {
		size: {
			sm: { tab: "h-6 px-2 text-xs" },
			md: { tab: "h-8 px-3 text-sm" },
			lg: { tab: "h-10 px-4 text-md" },
		},
		radius: {
			sm: {
				tabListContainer: "rounded-sm",
				tabList: "rounded-sm",
				tabIndicator: "rounded-sm",
			},
			md: {
				tabListContainer: "rounded-md",
				tabList: "rounded-md",
				tabIndicator: "rounded-md",
			},
			lg: {
				tabListContainer: "rounded-lg",
				tabList: "rounded-lg",
				tabIndicator: "rounded-lg",
			},
			full: {
				tabListContainer: "rounded-full",
				tabList: "rounded-full",
				tabIndicator: "rounded-full",
			},
		},
		fitContent: {
			true: {
				tabListContainer: "w-fit",
				tab: "w-fit",
			},
		},
		iconOnly: {
			true: {
				tab: "aspect-square px-0",
			},
		},
		variant: {
			primary: {
				tabList: "bg-surface-sunken",
				tabIndicator: "bg-surface-raised",
			},
			secondary: {
				tabList: "bg-transparent",
				tabIndicator: "bg-surface-raised ",
			},
			tertiary: {
				tab: "data-[selected]:text-primary",
				tabList: "border border-default",
				tabIndicator: "bg-primary-secondary",
			},
			ghost: {
				base: tabsVariants.variants.variant.secondary.base,
				tab: "data-[selected]:text-primary",
				tabListContainer: "rounded-none",
			},
		},
	},
});

export type TabsStyleProps = VariantProps<typeof tabsStyles>;
