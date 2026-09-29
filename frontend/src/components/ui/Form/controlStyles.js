const controlBaseStyles = ["rounded-md", "bg-bg-default", "transition-colors"];

const controlVariantStyles = {
	primary: ["border", "border-border-default"],
	secondary: ["border-0"],
};

const controlFocusStyles = {
	"focus-within": [
		"focus-within:border-border-primary",
		"focus-within:ring-2",
		"focus-within:ring-border-primary",
	],
	focus: ["focus:border-border-primary", "focus:ring-2", "focus:ring-border-primary"],
};

const controlErrorStyles = {
	"focus-within": [
		"focus-within:border-border-error",
		"focus-within:ring-2",
		"focus-within:ring-border-error",
	],
	focus: ["focus:border-border-error", "focus:ring-2", "focus:ring-border-error"],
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
	disabled = false,
	focus = "focus-within",
} = {}) => {
	const currentVariant = controlVariantStyles[variant] ?? controlVariantStyles.primary;

	if (disabled)
		return [...controlBaseStyles, ...currentVariant, ...controlDisabledStyles].join(" ");
	if (variant === "secondary") return [...controlBaseStyles, ...currentVariant].join(" ");

	const stateStyles = invalid
		? ["border-border-error", ...controlErrorStyles[focus]]
		: ["hover:border-border-secondary", ...controlFocusStyles[focus]];
	return [...controlBaseStyles, ...currentVariant, ...stateStyles].join(" ");
};
export { getControlStyles };
