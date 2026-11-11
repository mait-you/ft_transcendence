import { paginationVariants, tv, type VariantProps } from "@heroui/react";

export const paginationStyles = tv({
	defaultVariants: {
		radius: "full",
		variant: "primary",
	},

	slots: {
		base: `${paginationVariants.slots.base} w-fit`, // <HeroPagination>
		content: paginationVariants.slots.content, // <HeroPagination.Content>
		ellipsis: paginationVariants.slots.ellipsis, // <HeroPagination.Ellipsis>
		item: paginationVariants.slots.item, // <HeroPagination.Item>
		link: paginationVariants.slots.link, // <HeroPagination.Link>, .Previous, and .Next
		summary: paginationVariants.slots.summary, // <HeroPagination.Summary>
	},

	variants: {
		radius: {
			sm: { link: "rounded-sm" },
			md: { link: "rounded-md" },
			lg: { link: "rounded-lg" },
			lx: { link: "rounded-lx" },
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
