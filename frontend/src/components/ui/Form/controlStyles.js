const controlBaseStyles = ["rounded-md", "bg-bg-default", "transition-colors"];

const controlVariantStyles = {
	primary: ["border-thin", "border-border-default"],
	secondary: ["border-0", "bg-bg-secondary"],
};

const controlFocusStyles = {
	"focus-within": [
		"focus-within:border-border-primary",
		"focus-within:ring-2",
		"focus-within:ring-border-primary/20",
	],
	focus: ["focus:border-border-primary", "focus:ring-2", "focus:ring-border-primary/20"],
};

const controlErrorStyles = {
	"focus-within": [
		"focus-within:border-border-error",
		"focus-within:ring-2",
		"focus-within:ring-border-error/20",
	],
	focus: ["focus:border-border-error", "focus:ring-2", "focus:ring-border-error/20"],
};

const controlDisabledStyles = [
	"bg-bg-disabled",
	"border-border-disabled",
	"text-text-disabled",
	"cursor-not-allowed",
];

const getControlStyles = ({
	variant = "primary",
	invalid = false,
	error = false,
	disabled = false,
	focus = "focus-within",
} = {}) => {
	const currentVariant = controlVariantStyles[variant] ?? controlVariantStyles.primary;
	const isInvalid = Boolean(invalid || error);

	if (disabled) {
		return [...controlBaseStyles, ...currentVariant, ...controlDisabledStyles].join(" ");
	}

	if (variant === "secondary") {
		return [...controlBaseStyles, ...currentVariant].join(" ");
	}

	const stateStyles = isInvalid
		? ["border-border-error", ...controlErrorStyles[focus]]
		: ["hover:border-border-secondary", ...controlFocusStyles[focus]];

	return [...controlBaseStyles, ...currentVariant, ...stateStyles].join(" ");
};

export { getControlStyles };
