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

export type ChipRadius = NonNullable<VariantProps<typeof chipStyles>["radius"]>;
export type ChipColor = Exclude<NonNullable<VariantProps<typeof chipStyles>["color"]>, "accent">;
export type ChipVariant = NonNullable<VariantProps<typeof chipStyles>["variant"]>;
