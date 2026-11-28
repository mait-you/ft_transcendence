import { searchFieldVariants, tv, type VariantProps } from "@heroui/react";

const { variant } = searchFieldVariants.variants;

export const searchFieldStyles = tv({
	defaultVariants: {
		radius: "lg",
		variant: "primary",
		size: "md",
	},

	slots: {
		base: searchFieldVariants.slots.base,
		group: searchFieldVariants.slots.group,
		input: searchFieldVariants.slots.input,
		searchIcon: searchFieldVariants.slots.searchIcon,
		clearButton: searchFieldVariants.slots.clearButton,
	},

	variants: {
		size: {
			sm: {
				group: "h-8",
				input: "px-2.5 py-1 text-xs",
				searchIcon: "size-3.5 ms-2.5",
				clearButton: "size-6",
			},
			md: {
				group: "h-9",
				input: "px-3 py-1.5 text-sm",
				searchIcon: "size-4 ms-3",
				clearButton: "size-7",
			},
			lg: {
				group: "h-10",
				input: "px-4 py-2.5 text-base",
				searchIcon: "size-5 ms-3.5",
				clearButton: "size-8",
			},
		},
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
