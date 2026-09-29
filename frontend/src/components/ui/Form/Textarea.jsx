import { useFieldControl } from "./Field";
import { getControlStyles } from "./controlStyles";

const textareaSizes = {
	sm: "min-h-20 px-2 py-2 text-sm",
	md: "min-h-24 px-3 py-2 text-base",
	lg: "min-h-32 px-4 py-3 text-base",
};

const Textarea = ({ ref, size = "md", className, ...props }) => {
	const controlProps = useFieldControl(props);
	const currentSize = textareaSizes[size] ?? textareaSizes.md;

	const classes = [
		getControlStyles({
			invalid: controlProps["aria-invalid"],
			disabled: props.disabled,
			focus: "focus",
		}),
		currentSize,
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<textarea
			ref={ref}
			className={`w-full resize-y bg-transparent placeholder:text-text-tertiary outline-none ${classes}`}
			{...controlProps}
		/>
	);
};

export default Textarea;
