import { useFieldControl } from "./Field";
import { getControlStyles } from "./controlStyles";

const inputSizes = { sm: "h-8 text-sm", md: "h-10 text-base", lg: "h-12 text-base" };

const Input = ({
	ref,
	variant = "primary",
	size = "md",
	className,
	leftIcon,
	rightIcon,
	...props
}) => {
	const controlProps = useFieldControl(props);
	const currentSize = inputSizes[size] ?? inputSizes.md;

	const classes = [
		getControlStyles({
			variant,
			invalid: controlProps["aria-invalid"],
			disabled: props.disabled,
			focus: "focus-within",
		}),
		currentSize,
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<div className={`flex w-full items-center gap-2 px-3 ${classes}`}>
			{" "}
			{leftIcon}{" "}
			<input
				ref={ref}
				className="flex-1 bg-transparent outline-none placeholder:text-text-tertiary"
				{...controlProps}
			/>{" "}
			{rightIcon}{" "}
		</div>
	);
};
export default Input;
