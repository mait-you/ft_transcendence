import { avatarVariants, tv, type VariantProps } from "@heroui/styles";

const { size } = avatarVariants.variants;

export const avatarStyles = tv({
	defaultVariants: {
		variant: "primary",
		size: "md",
		radius: "full",
		outline: false,
	},

	slots: {
		base: avatarVariants.slots.base,
		fallback: avatarVariants.slots.fallback,
		image: avatarVariants.slots.image,
		blobatar: "size-full object-cover",
	},

	variants: {
		size: {
			sm: { base: size.sm.base },
			md: { base: size.md.base },
			lg: { base: size.lg.base },
			xl: { base: "size-16" },
		},
		radius: {
			sm: {
				base: "rounded-sm",
			},
			md: {
				base: "rounded-md",
			},
			lg: {
				base: "rounded-lg",
			},
			full: {
				base: "rounded-full",
			},
		},
		variant: {
			primary: { fallback: "bg-primary-secondary" },
			secondary: { fallback: "bg-surface-sunken" },
			tertiary: { base: "bg-transparent", fallback: "bg-transparent" },
		},
		outline: {
			true: { base: "border-thick border-default" },
		},
	},
});

export type AvatarStyleProps = VariantProps<typeof avatarStyles>;
