import { searchFieldVariants, tv, type VariantProps } from "@heroui/react";

export const searchFieldStyles = tv({
	extend: searchFieldVariants,

	variants: {
		variant: {
			primary: { base: searchFieldVariants.variants.variant.primary.base },
			secondary: { base: searchFieldVariants.variants.variant.secondary.base },
			tertiary: {
				base: searchFieldVariants.variants.variant.secondary.base,
				searchIcon: "text-icon-primary",
				clearButton: "text-icon-primary",
			},
			ghost: {
				group: "bg-transparent shadow-none",
			},
		},
		radius: {
			sm: { group: "rounded-sm" },
			md: { group: "rounded-md" },
			lg: { group: "rounded-lg" },
			full: { group: "rounded-full" },
		},
	},

	defaultVariants: {
		variant: "primary",
		radius: "lg",
	},
});

export type SearchFieldVariant = NonNullable<VariantProps<typeof searchFieldStyles>["variant"]>; // i don't need the NonNullable
export type SearchFieldRadius = NonNullable<VariantProps<typeof searchFieldStyles>["radius"]>;
