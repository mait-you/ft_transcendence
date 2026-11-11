import { linkVariants, tv } from "@heroui/react";

// Extract variant keys directly because linkVariants dos't have variants
const variants = {
	primary: { base: "text-primary" },
	secondary: { base: "text-secondary" },
	tertiary: {
		base: "text-tertiary",
		icon: "text-icon-primary",
	},
};

export const linkStyles = tv({
	extend: linkVariants,

	variants: {
		variant: variants,
	},

	defaultVariants: {
		variant: "primary",
	},
});

export type LinkStyleProps = {
	variant?: keyof typeof variants;
};
