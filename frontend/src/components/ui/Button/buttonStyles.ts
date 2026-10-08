const baseClasses =
	"relative inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-primary disabled:cursor-not-allowed";

const sizeClasses = {
	sm: "h-8 px-2 text-sm",
	md: "h-10 px-3 text-base",
	lg: "h-12 px-6 text-lg",
};

const iconOnlySizeClasses = {
	sm: "size-6",
	md: "size-8",
	lg: "size-12",
};

const variantClasses = {
	primary:
		"bg-bg-primary text-text-on-primary hover:bg-bg-primary-hover active:opacity-90 disabled:bg-bg-primary-disable disabled:text-text-disabled disabled:hover:bg-bg-primary-disable",

	secondary:
		"text-text-secondary hover:bg-bg-tertiary active:opacity-90 disabled:bg-bg-disabled disabled:text-text-disabled disabled:border-border-disabled disabled:hover:bg-bg-disabled",

	outline:
		"border-thin border-border-primary text-text-primary hover:bg-bg-primary-subdued active:opacity-90 disabled:bg-transparent disabled:border-border-disabled disabled:text-text-disabled disabled:hover:bg-transparent",

	danger: "bg-bg-error text-text-on-primary hover:opacity-90 active:opacity-80 disabled:bg-bg-disabled disabled:text-text-disabled disabled:hover:bg-bg-disabled",

	link: "text-text-primary hover:underline active:opacity-80 disabled:no-underline disabled:text-text-disabled",
};

// Standardize with other components that use "error" for danger variant
const buttonVariantClasses = {
	...variantClasses,
	error: variantClasses.danger,
};

type ButtonSize = keyof typeof sizeClasses;
type ButtonVariant = keyof typeof buttonVariantClasses;

export type { ButtonSize, ButtonVariant };
export {
	baseClasses,
	sizeClasses,
	iconOnlySizeClasses,
	buttonVariantClasses as variantClasses,
};
