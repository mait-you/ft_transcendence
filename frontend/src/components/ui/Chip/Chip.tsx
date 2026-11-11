import { Chip as HeroChip, type ChipProps as HeroChipProps } from "@heroui/react";
import { chipStyles, type ChipStyleProps } from "./chipStyles";

export interface ChipProps
	extends Omit<HeroChipProps, keyof ChipStyleProps | "className">, ChipStyleProps {
	color?: Exclude<ChipStyleProps["color"], "accent">;
	className?: string;
}

export const Chip = ({ color, variant, radius, className, children, ...rest }: ChipProps) => {
	const { base } = chipStyles({ color, variant, size: rest.size, radius });

	const props: HeroChipProps = {
		...rest,
		color: color === "primary" ? "accent" : color,
		variant: variant === "outline" ? "soft" : variant,
		children,
	};

	return <HeroChip {...props} className={base({ className })} />;
};

export default Chip;
