import { chipVariants, tv, type VariantProps } from "@heroui/styles";

export const chipStyles = tv({
	extend: chipVariants,

	variants: {
		variant: {
			outline: "border border-current",
		},
		color: {
			primary: chipVariants.variants.color.accent,
		},
		radius: {
			sm: "rounded-sm",
			md: "rounded-md",
			lg: "rounded-lg",
			full: "rounded-full",
		},
	},

	defaultVariants: {
		variant: "primary",
		color: "primary",
		radius: "lg",
	},
});

export type ChipStyleProps = VariantProps<typeof chipStyles>;
