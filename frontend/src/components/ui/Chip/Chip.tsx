import { Chip as HeroChip, type ChipProps as HeroChipProps } from "@heroui/react";
import { chipStyles, type ChipRadius, type ChipColor, type ChipVariant } from "./chipStyles";

interface ChipProps extends Omit<HeroChipProps, "color" | "variant" | "className"> {
	color?: ChipColor;
	variant?: ChipVariant;
	radius?: ChipRadius;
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
