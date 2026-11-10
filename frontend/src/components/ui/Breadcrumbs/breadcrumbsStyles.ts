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

export type BreadcrumbsVariants = {
	variant?: keyof typeof variants;
};
