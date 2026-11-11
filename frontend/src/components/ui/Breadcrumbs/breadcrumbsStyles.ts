import { breadcrumbsVariants, tv } from "@heroui/react";

const variants = {
	primary: { separator: "text-icon-primary" },
	secondary: {},
};

export const breadcrumbsStyles = tv({
	extend: breadcrumbsVariants,
	variants: {
		variant: variants,
	},
	defaultVariants: {
		variant: "primary",
	},
});

export type BreadcrumbsStyleProps = {
	variant?: keyof typeof variants;
};
