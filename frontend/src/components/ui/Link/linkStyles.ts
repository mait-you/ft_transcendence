import { linkVariants, tv, type VariantProps } from "@heroui/react";

export const linkStyles = tv({
	defaultVariants: {
		variant: "primary",
	},

	slots: {
		base: linkVariants.slots.base,
		icon: `${linkVariants.slots.icon} rtl:-scale-x-100`,
	},

	variants: {
		variant: {
			primary: { base: "text-primary" },
			secondary: { base: "text-secondary" },
			tertiary: {
				base: "text-tertiary",
				icon: "text-icon-primary",
			},
		},
	},
});

export type LinkStyleProps = VariantProps<typeof linkStyles>;
