import { buttonVariants, tv, type VariantProps } from "@heroui/styles";

const { size, variant } = buttonVariants.variants;

export const buttonStyles = tv({
	defaultVariants: {
		size: "md",
		radius: "lg",
		variant: "primary",
	},

	base: `${buttonVariants.base} disabled:pointer-events-auto data-pending:pointer-events-auto data-pending:cursor-wait`,

	variants: {
		size: {
			sm: `${size.sm} h-7 px-2 text-xs`,
			md: `${size.md} text-md`,
			lg: `${size.lg} h-11 md:h-11 text-md font-semibold`,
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
			tertiary: `${variant.tertiary} text-default`,
			outline: `${variant.outline} border border-primary`,
			ghost: `${variant.ghost} data-[hovered]:bg-transparent`,
			"ghost-soft": `${variant.ghost}`,
			danger: variant.danger,
			"danger-soft": variant["danger-soft"],
		},
	},
});

export type ButtonStyleProps = VariantProps<typeof buttonStyles>;
