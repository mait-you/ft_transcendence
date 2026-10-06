import { useContext } from "react";
import { getControlStyles } from "./controlStyles";
import FieldContext from "./fieldContext";

const textareaSizes = {
	sm: "min-h-20 px-2 py-2 text-sm",
	md: "min-h-24 px-3 py-2 text-base",
	lg: "min-h-32 px-4 py-3 text-base",
};

const Textarea = ({
	variant = "primary",
	size = "md",
	focusStyle = true,
	disabled = false,
	className = "",
	...props
}) => {
	const fieldContext = useContext(FieldContext);
	const currentSize = textareaSizes[size] ?? textareaSizes.md;

	const controlClasses = getControlStyles({
		variant,
		invalid: Boolean(fieldContext?.invalid),
		disabled,
		focus: "focus",
		focusStyle,
	});

	return (
		<textarea
			id={fieldContext?.id}
			disabled={disabled}
			className={`w-full resize-y placeholder:text-text-tertiary outline-none ${controlClasses} ${currentSize} ${className}`}
			{...props}
		/>
	);
};

export default Textarea;
