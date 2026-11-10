import { tv } from "@heroui/react";

export const resultsStateStyles = tv({
	slots: {
		loading: "h-24 w-full rounded-lg",
		error: "w-full",
		empty: "w-full rounded-lg border border-default bg-surface-sunken",
		emptyContent: "px-4 py-6 text-center text-secondary",
	},
});
