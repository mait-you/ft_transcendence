import { buttonVariants, tv, type VariantProps } from "@heroui/styles";

export const buttonStyles = tv({
	extend: buttonVariants,

	base: "font-medium",

	variants: {
		variant: {
			outline: "border-primary",
			tertiary: "text-default",
		},
		size: {
			sm: "text-sm",
			md: "text-md",
			lg: "text-lg font-semibold",
		},
		radius: {
			sm: "rounded-sm",
			md: "rounded-md",
			lg: "rounded-lg",
			full: "rounded-full",
		},
	},

	defaultVariants: {
		radius: "lg",
	},
});

export type ButtonVariant = NonNullable<VariantProps<typeof buttonStyles>["variant"]>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonStyles>["size"]>;
export type ButtonRadius = NonNullable<VariantProps<typeof buttonStyles>["radius"]>;
