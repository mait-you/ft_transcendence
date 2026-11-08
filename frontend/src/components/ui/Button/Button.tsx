import { Button as HeroButton, type ButtonProps as HeroButtonProps } from "@heroui/react";
import {
	buttonStyles,
	type ButtonVariant,
	type ButtonSize,
	type ButtonRadius,
} from "./buttonStyles";

interface ButtonProps extends Omit<HeroButtonProps, "variant" | "className" | "size"> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	radius?: ButtonRadius;
	className?: string;
}

export const Button = ({ variant, size, radius, isIconOnly, className, ...props }: ButtonProps) => {
	const style = buttonStyles({ variant, size, radius, isIconOnly, className });

	return <HeroButton {...props} isIconOnly={isIconOnly} className={style} />;
};

export default Button;
