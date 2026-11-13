import { Avatar as HeroAvatar, type AvatarProps as HeroAvatarProps, Badge } from "@heroui/react";
import initials from "initials";
import { useTranslation } from "react-i18next";
import { LuUser } from "react-icons/lu";

import { type AvatarStyleProps, avatarStyles } from "./avatarStyles";

export interface AvatarProps
	extends
		Omit<HeroAvatarProps, keyof AvatarStyleProps | "asChild" | "children" | "className">,
		AvatarStyleProps {
	name?: string;
	src?: string;
	isOnline?: boolean;
	className?: string;
}

const iconSizes: Record<NonNullable<AvatarStyleProps["size"]>, number> = {
	sm: 16,
	md: 20,
	lg: 24,
	xl: 32,
};

export const Avatar = ({
	name,
	src,
	size = "md",
	variant,
	radius,
	isOnline,
	className,
	...props
}: AvatarProps) => {
	const { t, i18n } = useTranslation();
	const styles = avatarStyles({ size, variant, radius });
	const iconSize = iconSizes[size] ?? 20;
	const fallback = (name && initials(name).slice(0, 2).toUpperCase()) || (
		<LuUser size={iconSize} />
	);
	const isRtl = i18n.dir() === "rtl";
	const badgePlacement = isRtl ? "bottom-left" : "bottom-right";

	return (
		<Badge.Anchor>
			<HeroAvatar {...props} className={styles.base({ className })}>
				{src && (
					<HeroAvatar.Image
						src={src}
						alt={name || t("common.avatar")}
						className={styles.image()}
					/>
				)}
				<HeroAvatar.Fallback className={styles.fallback()}>{fallback}</HeroAvatar.Fallback>
			</HeroAvatar>
			{isOnline && <Badge color="success" placement={badgePlacement} size="sm" />}
		</Badge.Anchor>
	);
};

export default Avatar;
