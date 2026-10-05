import { useContext } from "react";
import { FieldContext } from "./Field";
import { getControlStyles } from "./controlStyles";

const textareaSizes = {
	sm: "min-h-20 px-2 py-2 text-sm",
	md: "min-h-24 px-3 py-2 text-base",
	lg: "min-h-32 px-4 py-3 text-base",
};

const Textarea = ({
	variant = "primary",
	size = "md",
	invalid = false,
	disabled = false,
	className = "",
	...props
}) => {
	const id = useContext(FieldContext);
	const currentSize = textareaSizes[size] ?? textareaSizes.md;

	const controlClasses = getControlStyles({
		variant,
		invalid,
		disabled,
		focus: "focus",
	});

	return (
		<textarea
			id={id}
			disabled={disabled}
			className={`w-full resize-y bg-transparent placeholder:text-text-tertiary outline-none disabled:cursor-not-allowed ${controlClasses} ${currentSize} ${className}`}
			{...props}
		/>
	);
};

export default Textarea;
