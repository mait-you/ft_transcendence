import { tv, type VariantProps } from "@heroui/styles";

export const chipStyles = tv({
	defaultVariants: {
		radius: "lg",
		variant: "primary",
	},

	base: "",

	variants: {
		radius: {
			sm: "rounded-sm",
			md: "rounded-md",
			lg: "rounded-lg",
			full: "rounded-full",
		},
		variant: {
			primary: "",
			secondary: "",
			tertiary: "",
			soft: "",
			outline: "border border-current",
		},
	},
});

export type ChipStyleProps = VariantProps<typeof chipStyles> & {
	color?: "primary" | "default" | "success" | "warning" | "danger";
};
