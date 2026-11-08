import { Avatar as HeroAvatar, Badge, type AvatarProps as HeroAvatarProps } from "@heroui/react";
import initials from "initials";
import { LuUser } from "react-icons/lu";

import {
	avatarStyles,
	type AvatarRadius,
	type AvatarSize,
	type AvatarVariant,
} from "./avatarStyles";

export interface AvatarProps extends Omit<
	HeroAvatarProps,
	"size" | "variant" | "color" | "asChild" | "children" | "className"
> {
	name?: string;
	src?: string;
	size?: AvatarSize;
	variant?: AvatarVariant;
	radius?: AvatarRadius;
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
	const styles = avatarStyles({ size, variant, radius });
	const fallback = (name && initials(name).slice(0, 2).toUpperCase()) || <LuUser />;

	return (
		<Badge.Anchor>
			<HeroAvatar {...props} className={styles.base({ className })}>
				{src && <HeroAvatar.Image src={src} alt={name ?? ""} className={styles.image()} />}
				<HeroAvatar.Fallback className={styles.fallback()}>{fallback}</HeroAvatar.Fallback>
			</HeroAvatar>
			{isOnline && <Badge color="success" placement="bottom-right" size="sm" />}
		</Badge.Anchor>
	);
};

export default Avatar;
