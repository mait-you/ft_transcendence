import { LuLoader } from "react-icons/lu";

const baseClasses =
	"relative inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-primary aria-disabled:cursor-not-allowed";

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

// "aria-disabled:" works on <button> AND on <a> / <Link>.
// "disabled:" only works on real form controls, so it would do nothing on a link.
const variantClasses = {
	primary:
		"bg-bg-primary text-text-on-primary hover:bg-bg-primary-hover active:bg-bg-primary-active aria-disabled:bg-bg-primary-disable aria-disabled:text-text-disabled",
	secondary:
		"text-text-secondary hover:bg-bg-secondary-hover active:bg-bg-secondary-active aria-disabled:bg-bg-disabled aria-disabled:text-text-disabled aria-disabled:border-border-disabled",
	outline:
		"border border-border-primary text-text-primary hover:bg-bg-primary-subdued active:bg-bg-primary-subdued-hover aria-disabled:bg-transparent aria-disabled:border-border-disabled aria-disabled:text-text-disabled",
	danger: "bg-bg-error text-text-on-primary hover:bg-bg-error-hover active:bg-bg-error-active aria-disabled:bg-bg-disabled aria-disabled:text-text-disabled",
	link: "text-text-primary hover:underline active:opacity-80 aria-disabled:no-underline aria-disabled:text-text-disabled",
};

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

	// A link has no native "disabled", so we block the click ourselves.
	const handleClick = (event) => {
		if (isDisabled) {
			event.preventDefault();
			return;
		}
		onClick?.(event);
	};

	return (
		<Component
			// "type" is only for real buttons. On <a> it means something else.
			type={isButton ? (type ?? "button") : type}
			className={`${baseClasses} ${currentVariant} ${currentSize} ${className}`}
			// Native "disabled" only exists on <button>.
			disabled={isButton ? isDisabled : undefined}
			aria-disabled={isDisabled || undefined}
			aria-busy={loading}
			// Links stay in the Tab order unless we remove them.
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
