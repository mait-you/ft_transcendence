import { paginationVariants, tv, type VariantProps } from "@heroui/react";

const { size: heroSize } = paginationVariants.variants;

export const paginationStyles = tv({
	defaultVariants: {
		size: "md",
		radius: "full",
		variant: "primary",
	},

	slots: {
		base: `${paginationVariants.slots.base} w-fit max-w-full`, // <HeroPagination>
		content: `${paginationVariants.slots.content} flex-wrap justify-center`, // <HeroPagination.Content>
		ellipsis: paginationVariants.slots.ellipsis, // <HeroPagination.Ellipsis>
		item: paginationVariants.slots.item, // <HeroPagination.Item>
		link: paginationVariants.slots.link, // <HeroPagination.Link>, .Previous, and .Next
		summary: paginationVariants.slots.summary, // <HeroPagination.Summary>
	},

	variants: {
		size: {
			sm: { base: heroSize.sm.base },
			md: { base: heroSize.md.base },
			lg: { base: heroSize.lg.base },
		},
		radius: {
			sm: { link: "rounded-sm" },
			md: { link: "rounded-md" },
			lg: { link: "rounded-lg" },
			xl: { link: "rounded-xl" },
			full: { link: "rounded-full" },
		},
		variant: {
			primary: {
				link: "data-[active]:bg-primary data-[active]:text-on-bold",
			},
			secondary: {
				link: "data-[active]:bg-primary-secondary data-[active]:text-primary",
			},
			tertiary: {
				link: "data-[active]:border data-[active]:border-primary data-[active]:text-primary",
			},
			ghost: {
				link: "data-[active]:bg-transparent data-[active]:text-primary",
			},
		},
	},
});

export type PaginationStyleProps = VariantProps<typeof paginationStyles>;
