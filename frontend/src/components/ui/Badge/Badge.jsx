const variants = {
	primary: "bg-bg-primary-subdued text-text-primary border-transparent",
	secondary: "bg-bg-tertiary text-text-secondary border-transparent",
	neutral: "bg-bg-tertiary text-text-secondary border-transparent",
	success: "bg-bg-success-subdued text-text-success border-transparent",
	warning: "bg-bg-warning-subdued text-text-warning border-transparent",
	error: "bg-bg-error-subdued text-text-error border-transparent",
	danger: "bg-bg-error-subdued text-text-error border-transparent",
	outline: "bg-transparent text-text-secondary border-border-default",
};

const dotVariants = {
	primary: "bg-bg-primary",
	secondary: "bg-neutral-500",
	neutral: "bg-neutral-500",
	success: "bg-bg-success",
	warning: "bg-bg-warning",
	error: "bg-bg-error",
	danger: "bg-bg-error",
	outline: "bg-neutral-500",
};

const sizes = {
	sm: "px-2 py-0.5 text-xs gap-1",
	md: "px-2.5 py-0.5 text-xs gap-1.5",
	lg: "px-3 py-1 text-sm gap-2",
};

const shapes = {
	pill: "rounded-full",
	rounded: "rounded-md",
};

const Badge = ({
	children,
	variant = "primary",
	size = "md",
	shape = "pill",
	withDot = false,
	leftIcon,
	rightIcon,
	className = "",
	...props
}) => {
	const currentVariant = variants[variant] ?? variants.primary;
	const currentSize = sizes[size] ?? sizes.md;
	const currentShape = shapes[shape] ?? shapes.pill;
	const currentDot = dotVariants[variant] ?? dotVariants.primary;

	return (
		<span
			className={`inline-flex items-center justify-center font-medium border-thin ${currentVariant} ${currentSize} ${currentShape} ${className}`}
			{...props}
		>
			{withDot && <span className={`size-1.5 rounded-full shrink-0 ${currentDot}`} />}
			{leftIcon}
			<span>{children}</span>
			{rightIcon}
		</span>
	);
};

export default Badge;
