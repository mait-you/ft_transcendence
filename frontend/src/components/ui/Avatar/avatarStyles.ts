import { avatarVariants, tv, type VariantProps } from "@heroui/styles";

export const avatarStyles = tv({
	extend: avatarVariants,

	variants: {
		variant: {
			primary: { fallback: "bg-primary text-on-bold" },
			secondary: { fallback: "bg-surface-sunken text-primary" },
			tertiary: { fallback: avatarVariants.variants.variant.default },
		},
		size: {
			xl: { base: "size-16" },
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
		size: "md",
		radius: "full",
	},
});

type AvatarStyleProps = VariantProps<typeof avatarStyles>;

export type AvatarVariant = Exclude<NonNullable<AvatarStyleProps["variant"]>, "default" | "soft">;
export type AvatarSize = NonNullable<AvatarStyleProps["size"]>;
export type AvatarRadius = NonNullable<AvatarStyleProps["radius"]>;
