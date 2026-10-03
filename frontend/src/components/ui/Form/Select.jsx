import { LuChevronDown } from "react-icons/lu";
import { getControlStyles } from "./controlStyles";

const selectSizes = {
	sm: "h-8 text-sm",
	md: "h-10 text-base",
	lg: "h-12 text-base",
};

const Select = ({
	ref,
	options,
	placeholder,
	variant = "primary",
	size = "md",
	invalid = false,
	error = false,
	disabled = false,
	required = false,
	leftIcon,
	className = "",
	children,
	...props
}) => {
	const currentSize = selectSizes[size] ?? selectSizes.md;

	const controlClasses = getControlStyles({
		variant,
		invalid: invalid || error,
		disabled,
		focus: "focus-within",
	});

	return (
		<div
			className={`relative flex w-full items-center gap-2 px-3 ${controlClasses} ${currentSize} ${className}`}
		>
			{leftIcon}

			<select
				ref={ref}
				disabled={disabled}
				required={required}
				className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-text-default outline-none disabled:cursor-not-allowed"
				{...props}
			>
				{placeholder && (
					<option value="" disabled hidden={required} className="bg-bg-default text-text-default">
						{placeholder}
					</option>
				)}

				{options
					? options.map((option) => {
							const isObject = typeof option === "object" && option !== null;
							const value = isObject ? option.value : option;
							const label = isObject ? option.label : option;
							const optDisabled = isObject ? option.disabled : false;
							return (
								<option
									key={value}
									value={value}
									disabled={optDisabled}
									className="bg-bg-default text-text-default"
								>
									{label}
								</option>
							);
						})
					: children}
			</select>

			<LuChevronDown
				className="pointer-events-none absolute right-3 size-icon-sm text-icon-secondary"
				strokeWidth="var(--icon-stroke-width)"
			/>
		</div>
	);
};

export default Select;
