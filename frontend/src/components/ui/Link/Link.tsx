import { Link as HeroLink, type LinkProps as HeroLinkProps } from "@heroui/react";
import type { ReactNode } from "react";
import { linkStyles, type LinkVariant } from "./linkStyle";

export interface LinkProps extends Omit<HeroLinkProps, "className" | "children"> {
	variant?: LinkVariant;
	children?: ReactNode;
	showIcon?: boolean;
	className?: string;
}

export const Link = ({ variant, showIcon, className, children, ...props }: LinkProps) => {
	const styles = linkStyles({ variant });

	return (
		<HeroLink {...props} className={styles.base({ className })}>
			{children}
			{showIcon && <HeroLink.Icon className={styles.icon()} />}
		</HeroLink>
	);
};

export default Link;
