import { tv, type VariantProps } from "@heroui/react";

export const resultsStateStyles = tv({
	defaultVariants: {
		layout: "block",
	},

	slots: {
		loading: "w-full",
		skeleton: "max-w-compact h-40 rounded-lg",
		error: "max-w-compact",
		empty: "w-full",
		emptyContent: "text-center text-sm text-secondary",
	},

	variants: {
		layout: {
			block: {},
			list: {
				loading: "flex w-full flex-col gap-3",
				skeleton: "w-full max-w-none",
			},
			grid: {
				loading: "grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3",
				skeleton: "w-full max-w-none",
			},
		},
	},
});

export type ResultsStateStyleProps = VariantProps<typeof resultsStateStyles>;
