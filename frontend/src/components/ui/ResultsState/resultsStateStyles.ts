import { tv, type VariantProps } from "@heroui/react";

export const resultsStateStyles = tv({
	slots: {
		loading: "",
		skeleton: "w-compact h-40 rounded-lg",
		error: "max-w-compact",
		empty: "max-w-compact border border-dashed border-default",
		emptyContent: "py-10 text-center text-sm text-secondary",
	},

	variants: {
		layout: {
			block: {},
			list: {
				loading: "flex w-full flex-col gap-3",
				skeleton: "w-full",
			},
			grid: {
				loading: "grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
				skeleton: "w-full",
			},
		},
	},

	defaultVariants: {
		layout: "block",
	},
});

export type ResultsStateStyleProps = VariantProps<typeof resultsStateStyles>;
