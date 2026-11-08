import { Button as HeroButton, type ButtonProps as HeroButtonProps } from "@heroui/react";
import { buttonStyles, type ButtonVariant, type ButtonRadius } from "./buttonStyles";

interface ButtonProps extends Omit<HeroButtonProps, "variant" | "className"> {
	variant?: ButtonVariant;
	radius?: ButtonRadius;
	className?: string;
}

export const Button = ({ radius, className, ...props }: ButtonProps) => {
	const style = buttonStyles({
		variant: props.variant,
		size: props.size,
		fullWidth: props.fullWidth,
		isIconOnly: props.isIconOnly,
		radius,
		className,
	});

	return <HeroButton {...props} className={style} />;
};

export default Button;
