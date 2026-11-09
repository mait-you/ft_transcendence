import { buttonVariants, tv, type VariantProps } from "@heroui/styles";

export const buttonStyles = tv({
	extend: buttonVariants,

	base: "disabled:pointer-events-auto data-pending:pointer-events-auto data-pending:cursor-wait",

	variants: {
		variant: {
			outline: "border border-primary",
			tertiary: "text-default",
			ghost: "data-[hovered=true]:bg-transparent",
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
export type ButtonRadius = NonNullable<VariantProps<typeof buttonStyles>["radius"]>;
