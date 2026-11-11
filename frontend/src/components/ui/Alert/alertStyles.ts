import { alertVariants, tv, type VariantProps } from "@heroui/styles";

export const alertStyles = tv({
	extend: alertVariants,

	slots: {
		base: "border",
		title: "font-semibold",
		description: "text-default text-sm",
	},

	variants: {
		variant: {
			primary: { base: "bg-primary-secondary border-primary" },
			secondary: { base: "bg-surface-sunken border-secondary" },
			tertiary: {
				base: "bg-surface-sunken",
				title: "text-primary",
				indicator: "text-icon-primary",
			},
			success: { base: "bg-success-secondary border-success" },
			warning: { base: "bg-warning-secondary border-warning" },
			danger: { base: "bg-danger-secondary border-danger" },
		},
		radius: {
			sm: { base: "rounded-sm" },
			md: { base: "rounded-md" },
			lg: { base: "rounded-lg" },
			full: { base: "rounded-full" },
		},
	},

	defaultVariants: {
		variant: "primary",
		radius: "lg",
	},
});

export type AlertStyleProps = VariantProps<typeof alertStyles>;

export const statusMap: Record<
	NonNullable<AlertStyleProps["variant"]>,
	NonNullable<VariantProps<typeof alertVariants>["status"]>
> = {
	primary: "accent",
	secondary: "default",
	tertiary: "default",
	success: "success",
	warning: "warning",
	danger: "danger",
};
