import { chipVariants, tv, type VariantProps } from "@heroui/styles";

const { color, variant } = chipVariants.variants;

export const chipStyles = tv({
	defaultVariants: {
		color: "primary",
		radius: "lg",
		variant: "primary",
	},

	slots: {
		base: chipVariants.slots.base,
		label: chipVariants.slots.label,
	},

	variants: {
		color: {
			primary: color.accent,
			default: color.default,
			success: color.success,
			warning: color.warning,
			danger: color.danger,
		},
		radius: {
			sm: "rounded-sm",
			md: "rounded-md",
			lg: "rounded-lg",
			full: "rounded-full",
		},
		variant: {
			primary: variant.primary,
			secondary: variant.secondary,
			tertiary: variant.tertiary,
			soft: variant.soft,
			outline: "border border-current",
		},
	},
});

export type ChipStyleProps = VariantProps<typeof chipStyles>;
