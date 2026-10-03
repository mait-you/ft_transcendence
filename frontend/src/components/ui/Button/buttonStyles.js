const baseClasses =
	"relative inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-primary disabled:cursor-not-allowed aria-disabled:cursor-not-allowed";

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
		"bg-bg-primary text-text-on-primary hover:bg-bg-primary-hover active:opacity-90 disabled:bg-bg-primary-disable disabled:text-text-disabled disabled:hover:bg-bg-primary-disable aria-disabled:bg-bg-primary-disable aria-disabled:text-text-disabled",

	secondary:
		"text-text-secondary hover:bg-bg-tertiary active:opacity-90 disabled:bg-bg-disabled disabled:text-text-disabled disabled:border-border-disabled disabled:hover:bg-bg-disabled aria-disabled:bg-bg-disabled aria-disabled:text-text-disabled aria-disabled:border-border-disabled",

	outline:
		"border-thin border-border-primary text-text-primary hover:bg-bg-primary-subdued active:opacity-90 disabled:bg-transparent disabled:border-border-disabled disabled:text-text-disabled disabled:hover:bg-transparent aria-disabled:bg-transparent aria-disabled:border-border-disabled aria-disabled:text-text-disabled",

	danger:
		"bg-bg-error text-text-on-primary hover:opacity-90 active:opacity-80 disabled:bg-bg-disabled disabled:text-text-disabled disabled:hover:bg-bg-disabled aria-disabled:bg-bg-disabled aria-disabled:text-text-disabled",

	link: "text-text-primary hover:underline active:opacity-80 disabled:no-underline disabled:text-text-disabled aria-disabled:no-underline aria-disabled:text-text-disabled",
};

// Standardize with other components that use "error" for danger variant
variantClasses.error = variantClasses.danger;

export { baseClasses, sizeClasses, iconOnlySizeClasses, variantClasses };
