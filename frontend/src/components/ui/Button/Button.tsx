import { Button as HeroButton, type ButtonProps as HeroButtonProps } from "@heroui/react";

import { type ButtonStyleProps, buttonStyles } from "./buttonStyles";

export interface ButtonProps
	extends Omit<HeroButtonProps, keyof ButtonStyleProps | "className">, ButtonStyleProps {
	className?: string;
}

export const Button = ({ variant, radius, className, ...props }: ButtonProps) => {
	const style = buttonStyles({
		variant,
		size: props.size,
		radius,
		className,
	});

	return <HeroButton {...props} className={style} />;
};

export default Button;
