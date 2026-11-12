import { searchFieldVariants, tv, type VariantProps } from "@heroui/react";

const { variant } = searchFieldVariants.variants;

export const searchFieldStyles = tv({
	defaultVariants: {
		radius: "lg",
		variant: "primary",
	},

	slots: {
		base: searchFieldVariants.slots.base,
		group: searchFieldVariants.slots.group,
		input: searchFieldVariants.slots.input,
		searchIcon: searchFieldVariants.slots.searchIcon,
		clearButton: searchFieldVariants.slots.clearButton,
	},

	variants: {
		radius: {
			sm: { group: "rounded-sm" },
			md: { group: "rounded-md" },
			lg: { group: "rounded-lg" },
			full: { group: "rounded-full" },
		},
		variant: {
			primary: { base: variant.primary.base },
			secondary: { base: variant.secondary.base },
			tertiary: {
				base: variant.secondary.base,
				searchIcon: "text-icon-primary",
				clearButton: "text-icon-primary",
			},
			ghost: {
				group: "bg-transparent shadow-none focus-within:ring-0",
				searchIcon: "text-icon-primary",
				clearButton: "text-icon-primary m-0 p-0",
			},
		},
	},
});

export type SearchFieldStyleProps = VariantProps<typeof searchFieldStyles>;
