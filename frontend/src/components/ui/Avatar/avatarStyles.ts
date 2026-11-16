import { avatarVariants, tv, type VariantProps } from "@heroui/styles";

const { color, size } = avatarVariants.variants;

export const avatarStyles = tv({
	defaultVariants: {
		variant: "primary",
		size: "md",
		radius: "full",
	},

	slots: {
		base: avatarVariants.slots.base,
		fallback: `${avatarVariants.slots.fallback} ${color.default.fallback}`,
		image: avatarVariants.slots.image,
	},

	variants: {
		size: {
			sm: { base: size.sm.base },
			md: { base: size.md.base },
			lg: { base: size.lg.base },
			xl: { base: "size-16" },
		},
		radius: {
			sm: { base: "rounded-sm" },
			md: { base: "rounded-md" },
			lg: { base: "rounded-lg" },
			full: { base: "rounded-full" },
		},
		variant: {
			primary: { fallback: "bg-primary text-on-bold" },
			secondary: { fallback: "bg-surface-sunken text-primary" },
			tertiary: { base: "bg-transparent" },
		},
	},
});

export type AvatarStyleProps = VariantProps<typeof avatarStyles>;
