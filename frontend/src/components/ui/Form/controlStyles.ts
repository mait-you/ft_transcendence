const controlBaseStyles = "rounded-md bg-bg-default transition-colors";

const controlVariantStyles = {
	primary: "border-thin border-border-default",
	secondary: "border-0 bg-bg-secondary",
};

const controlFocusStyles = {
	focusWithin:
		"focus-within:border-border-primary focus-within:ring-2 focus-within:ring-border-primary/20",
	focus: "focus:border-border-primary focus:ring-2 focus:ring-border-primary/20",
};

const controlErrorStyles = {
	focusWithin:
		"focus-within:border-border-error focus-within:ring-2 focus-within:ring-border-error/20",
	focus: "focus:border-border-error focus:ring-2 focus:ring-border-error/20",
};

const controlDisabledStyles =
	"bg-bg-disabled border-border-disabled text-text-disabled cursor-not-allowed";

interface ControlStyleOptions {
	variant?: keyof typeof controlVariantStyles;
	invalid?: boolean;
	disabled?: boolean;
	focus?: keyof typeof controlFocusStyles;
	focusStyle?: boolean;
}

const getControlStyles = ({
	variant = "primary",
	invalid = false,
	disabled = false,
	focus = "focusWithin",
	focusStyle = true,
}: ControlStyleOptions = {}) => {
	const currentVariant =
		controlVariantStyles[variant] ?? controlVariantStyles.primary;

	if (disabled) {
		return `${controlBaseStyles} ${currentVariant} ${controlDisabledStyles}`;
	}

	if (variant === "secondary") {
		return `${controlBaseStyles} ${currentVariant}`;
	}

	const focusClass = focusStyle
		? invalid
			? controlErrorStyles[focus]
			: controlFocusStyles[focus]
		: "";

	const baseState = invalid
		? "border-border-error"
		: "hover:border-border-secondary";

	const stateStyles = focusClass ? `${baseState} ${focusClass}` : baseState;

	return `${controlBaseStyles} ${currentVariant} ${stateStyles}`;
};

export type { ControlStyleOptions };
export { getControlStyles };
