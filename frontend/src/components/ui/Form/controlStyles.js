const controlBaseStyles = [
	"rounded-md",
	"border",
	"bg-bg-default",
	"border-border-default",
	"transition-colors",
];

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

const getControlStyles = ({ invalid = false, disabled = false, focus = "focus-within" } = {}) => {
	const variant = disabled
		? controlDisabledStyles
		: invalid
			? ["border-border-error", ...controlErrorStyles[focus]]
			: ["hover:border-border-secondary", ...controlFocusStyles[focus]];

	return [...controlBaseStyles, ...variant].join(" ");
};

export { getControlStyles };
