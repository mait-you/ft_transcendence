import { Chip as HeroChip, type ChipProps as HeroChipProps } from "@heroui/react";

import { type ChipStyleProps, chipStyles } from "./chipStyles";

export interface ChipProps
	extends Omit<HeroChipProps, keyof ChipStyleProps | "className">, ChipStyleProps {
	className?: string;
}

export const Chip = ({
	color = "primary",
	variant = "primary",
	radius = "lg",
	className,
	children,
	...rest
}: ChipProps) => {
	const heroColor = color === "primary" ? "accent" : color;
	const heroVariant = variant === "outline" ? "soft" : variant;
	const customClass = chipStyles({ radius, variant, className });

	return (
		<HeroChip {...rest} color={heroColor} variant={heroVariant} className={customClass}>
			{children}
		</HeroChip>
	);
};

export default Chip;
