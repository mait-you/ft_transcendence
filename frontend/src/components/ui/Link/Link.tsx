import type { ReactNode } from "react";
import { Link as HeroLink, type LinkProps as HeroLinkProps } from "@heroui/react";

import { type LinkStyleProps, linkStyles } from "./linkStyles";

export interface LinkProps
	extends Omit<HeroLinkProps, keyof LinkStyleProps | "className" | "children">, LinkStyleProps {
	children?: ReactNode;
	showIcon?: boolean;
	className?: string;
}

export const Link = ({ variant, showIcon = false, className, children, ...props }: LinkProps) => {
	const styles = linkStyles({ variant });

	return (
		<HeroLink {...props} className={styles.base({ className })}>
			{children}
			{showIcon && <HeroLink.Icon className={styles.icon()} />}
		</HeroLink>
	);
};

export default Link;
