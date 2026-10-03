import { getControlStyles } from "./controlStyles";

const inputSizes = {
	sm: "h-8 text-sm",
	md: "h-10 text-base",
	lg: "h-12 text-base",
};

const Input = ({
	ref,
	variant = "primary",
	size = "md",
	invalid = false,
	error = false,
	disabled = false,
	className = "",
	leftIcon,
	rightIcon,
	...props
}) => {
	const currentSize = inputSizes[size] ?? inputSizes.md;

	const controlClasses = getControlStyles({
		variant,
		invalid: invalid || error,
		disabled,
		focus: "focus-within",
	});

	return (
		<div
			className={`flex w-full items-center gap-2 px-3 ${controlClasses} ${currentSize} ${className}`}
		>
			{leftIcon}
			<input
				ref={ref}
				disabled={disabled}
				className="flex-1 bg-transparent outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed"
				{...props}
			/>
			{rightIcon}
		</div>
	);
};

export default Input;
