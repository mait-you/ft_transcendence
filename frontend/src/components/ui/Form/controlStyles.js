const controlBaseStyles = [
	"rounded-md",
	"border",
	"bg-bg-default",
	"border-border-default",
	"transition-colors",
];

const controlVariants = {
	default: [
		"border-border-default",
		"hover:border-border-secondary",
		"focus-within:border-border-primary",
		"focus-within:ring-2",
		"focus-within:ring-border-primary",
	],

	error: [
		"border-border-error",
		"focus-within:border-border-error",
		"focus-within:ring-border-error",
	],

	disabled: [
		"bg-bg-disabled",
		"border-border-disabled",
		"text-text-disabled",
		"cursor-not-allowed",
	],
};

const getControlStyles = ({ invalid = false, disabled = false } = {}) => {
	const variant = disabled ? "disabled" : invalid ? "error" : "default";
	return [...controlBaseStyles, ...controlVariants[variant]].join(" ");
};

export { getControlStyles };
