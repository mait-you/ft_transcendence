import { useGaze } from "@blobatar/react/gaze";
import { Blobatar } from "@blobatar/react";
import { Avatar as HeroAvatar, type AvatarProps as HeroAvatarProps } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { useFilePreview } from "@/hooks";
import { type AvatarStyleProps, avatarStyles } from "./avatarStyles";

export interface AvatarProps
	extends
		Omit<HeroAvatarProps, keyof AvatarStyleProps | "asChild" | "children" | "className">,
		AvatarStyleProps {
	name?: string;
	alt?: string;
	src?: string;
	animate?: "always" | "hover";
	followCursor?: boolean;
	className?: string;
}

export const Avatar = ({
	name = "avatar",
	alt,
	src,
	size,
	variant,
	radius,
	outline,
	animate = "hover",
	followCursor = false,
	className,
	...props
}: AvatarProps) => {
	const { t } = useTranslation();
	const { ref } = useGaze({
		travel: 15,
		lookAt: "pointer",
	});
	const resolvedSrc = useFilePreview(src);
	const styles = avatarStyles({ size, variant, radius, outline });
	const imageAlt = alt || name || t("Avatar.avatar");

	return (
		<HeroAvatar {...props} className={styles.base({ className })}>
			{resolvedSrc && (
				<HeroAvatar.Image src={resolvedSrc} alt={imageAlt} className={styles.image()} />
			)}
			<HeroAvatar.Fallback className={styles.fallback()}>
				<Blobatar
					ref={followCursor ? ref : undefined}
					name={name}
					background={false}
					animate={animate}
					className={styles.blobatar()}
				/>
			</HeroAvatar.Fallback>
		</HeroAvatar>
	);
};

export default Avatar;
