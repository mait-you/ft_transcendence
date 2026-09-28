import { LuLoader } from "react-icons/lu";

const baseClasses =
	"relative inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-primary disabled:cursor-not-allowed";

const sizeClasses = {
	sm: "h-8 px-2 text-sm",
	md: "h-10 px-3 text-base",
	lg: "h-12 px-6 text-lg",
};

const iconOnlySizeClasses = {
	sm: "size-6",
	md: "size-8",
	lg: "size-12",
};

const variantClasses = {
	primary:
		"bg-bg-primary text-text-on-primary hover:bg-bg-primary-hover active:bg-bg-primary-active disabled:bg-bg-primary-disable disabled:text-text-disabled",
	secondary:
		"text-text-secondary hover:bg-bg-secondary-hover active:bg-bg-secondary-active disabled:bg-bg-disabled disabled:text-text-disabled disabled:border-border-disabled",
	outline:
		"border border-border-primary text-text-primary hover:bg-bg-primary-subdued active:bg-bg-primary-subdued-hover disabled:bg-transparent disabled:border-border-disabled disabled:text-text-disabled",
	danger: "bg-bg-error text-text-on-primary hover:bg-bg-error-hover active:bg-bg-error-active disabled:bg-bg-disabled disabled:text-text-disabled",
	link: "text-text-primary hover:underline active:opacity-80 disabled:no-underline disabled:text-text-disabled",
};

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
	...props
}) => {
	const currentSize = iconOnly
		? (iconOnlySizeClasses[size] ?? iconOnlySizeClasses.md)
		: (sizeClasses[size] ?? sizeClasses.md);

	const currentVariant = variantClasses[variant] ?? variantClasses.primary;

	return (
		<button
			type={type}
			className={`${baseClasses} ${currentVariant} ${currentSize} ${className}`}
			disabled={loading || disabled}
			aria-busy={loading}
			{...props}
		>
			<span
				className={`inline-flex items-center justify-center gap-2`}
			>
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

			{loading && <LuLoader />}
		</button>
	);
};

export default Button;
