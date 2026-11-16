import { breadcrumbsVariants, tv, type VariantProps } from "@heroui/react";

export const breadcrumbsStyles = tv({
	defaultVariants: {
		variant: "primary",
	},

	slots: {
		base: breadcrumbsVariants.slots.base,
		item: breadcrumbsVariants.slots.item,
		link: breadcrumbsVariants.slots.link,
		separator: breadcrumbsVariants.slots.separator,
	},

	variants: {
		variant: {
			primary: { separator: "text-icon-primary" },
			secondary: {},
		},
	},
});

export type BreadcrumbsStyleProps = VariantProps<typeof breadcrumbsStyles>;
