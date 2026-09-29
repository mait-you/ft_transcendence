import { LuLoader } from "react-icons/lu";
import { baseClasses, sizeClasses, iconOnlySizeClasses, variantClasses } from "./buttonStyles";

const Button = ({
	as: Component = "button",
	children,
	variant = "primary",
	size = "md",
	loading = false,
	leftIcon,
	rightIcon,
	iconOnly = false,
	disabled = false,
	type,
	className = "",
	onClick,
	...props
}) => {
	const isButton = Component === "button";
	const isDisabled = loading || disabled;

	const currentSize = iconOnly
		? (iconOnlySizeClasses[size] ?? iconOnlySizeClasses.md)
		: (sizeClasses[size] ?? sizeClasses.md);

	const currentVariant = variantClasses[variant] ?? variantClasses.primary;

	const handleClick = (event) => {
		if (isDisabled) {
			event.preventDefault();
			return;
		}

		onClick?.(event);
	};

	return (
		<Component
			type={isButton ? (type ?? "button") : type}
			className={`${baseClasses} ${currentVariant} ${currentSize} ${className}`}
			disabled={isButton ? isDisabled : undefined}
			aria-disabled={isDisabled || undefined}
			aria-busy={loading}
			tabIndex={!isButton && isDisabled ? -1 : undefined}
			onClick={handleClick}
			{...props}
		>
			<span className="inline-flex items-center justify-center gap-2">
				{iconOnly ? (
					children
				) : (
					<>
						{leftIcon}
						{children}
						{rightIcon}
					</>
				)}
			</span>

			{loading && <LuLoader className="animate-spin" aria-hidden="true" />}
		</Component>
	);
};

export default Button;
