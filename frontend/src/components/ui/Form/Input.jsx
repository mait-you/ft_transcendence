import { useContext } from "react";
import { getControlStyles } from "./controlStyles";
import FieldContext from "./fieldContext";

const inputSizes = {
	sm: "h-8 text-sm",
	md: "h-10 text-base",
	lg: "h-12 text-base",
};

const Input = ({
	variant = "primary",
	size = "md",
	focusStyle = true,
	disabled = false,
	className = "",
	leftIcon,
	rightIcon,
	...props
}) => {
	const fieldContext = useContext(FieldContext);
	const currentSize = inputSizes[size] ?? inputSizes.md;

	const controlClasses = getControlStyles({
		variant,
		invalid: Boolean(fieldContext?.invalid),
		disabled,
		focus: "focusWithin",
		focusStyle,
	});

	return (
		<div
			className={`flex w-full items-center gap-2 px-3 ${controlClasses} ${currentSize} ${className}`}
		>
			{leftIcon}
			<input
				id={fieldContext?.id}
				disabled={disabled}
				className="flex-1 bg-transparent outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed"
				{...props}
			/>
			{rightIcon}
		</div>
	);
};

export default Input;
