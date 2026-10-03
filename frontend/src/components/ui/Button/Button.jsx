import { LuLoader } from "react-icons/lu";
import { baseClasses, sizeClasses, iconOnlySizeClasses, variantClasses } from "./buttonStyles";

const Button = ({
	children,
	variant = "primary",
	size = "md",
	loading = false,
	leftIcon,
	rightIcon,
	iconOnly = false,
	disabled = false,
	type = "button",
	className = "",
	onClick,
	...props
}) => {
	const isDisabled = loading || disabled;

	const currentSize = iconOnly
		? (iconOnlySizeClasses[size] ?? iconOnlySizeClasses.md)
		: (sizeClasses[size] ?? sizeClasses.md);

	const currentVariant = variantClasses[variant] ?? variantClasses.primary;

	return (
		<button
			type={type}
			disabled={isDisabled}
			aria-disabled={isDisabled || undefined}
			className={`${baseClasses} ${currentVariant} ${currentSize} ${className}`}
			onClick={onClick}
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

			{loading && <LuLoader className="animate-spin size-icon-sm ml-1" aria-hidden="true" />}
		</button>
	);
};

export default Button;
