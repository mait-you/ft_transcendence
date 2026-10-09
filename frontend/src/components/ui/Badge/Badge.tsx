import { variants, dotVariants, sizes, shapes } from "./badgeStyles";

import type { BadgeSize, BadgeVariant, BadgeShape } from "./badgeStyles";
import type { HTMLAttributes, ReactNode } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
	variant?: BadgeVariant;
	size?: BadgeSize;
	shape?: BadgeShape;
	withDot?: boolean;
	leftIcon?: ReactNode;
	rightIcon?: ReactNode;
}

const Badge = ({
	children,
	variant = "primary",
	size = "md",
	shape = "pill",
	withDot = false,
	leftIcon,
	rightIcon,
	className = "",
	...props
}: BadgeProps) => {
	const currentVariant = variants[variant] ?? variants.primary;
	const currentDot = dotVariants[variant] ?? dotVariants.primary;
	const currentSize = sizes[size] ?? sizes.md;
	const currentShape = shapes[shape] ?? shapes.pill;

	return (
		<span
			className={`inline-flex items-center justify-center font-medium border-thin ${currentVariant} ${currentSize} ${currentShape} ${className}`}
			{...props}
		>
			{withDot && <span className={`size-1.5 rounded-full shrink-0 ${currentDot}`} />}
			{leftIcon}
			<span>{children}</span>
			{rightIcon}
		</span>
	);
};

export default Badge;
