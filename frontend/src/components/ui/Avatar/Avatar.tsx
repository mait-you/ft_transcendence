import { Avatar as HeroAvatar, Badge, type AvatarProps as HeroAvatarProps } from "@heroui/react";
import initials from "initials";
import { LuUser } from "react-icons/lu";
import { useTranslation } from "react-i18next";

import { avatarStyles, type AvatarStyleProps } from "./avatarStyles";

export interface AvatarProps
	extends
		Omit<HeroAvatarProps, keyof AvatarStyleProps | "asChild" | "children" | "className">,
		AvatarStyleProps {
	name?: string;
	src?: string;
	isOnline?: boolean;
	className?: string;
}

export const Avatar = ({
	name,
	src,
	size,
	variant,
	radius,
	isOnline,
	className,
	...props
}: AvatarProps) => {
	const { t } = useTranslation();
	const styles = avatarStyles({ size, variant, radius });
	const fallback = (name && initials(name).slice(0, 2).toUpperCase()) || <LuUser size={16} />;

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
			{isOnline && <Badge color="success" placement="bottom-right" size="sm" />}
		</Badge.Anchor>
	);
};

export default Avatar;
