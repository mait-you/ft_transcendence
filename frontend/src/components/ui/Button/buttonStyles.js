const baseClasses =
	"relative inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-primary aria-disabled:cursor-not-allowed";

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
		"bg-bg-primary text-text-on-primary hover:bg-bg-primary-hover active:bg-bg-primary-active aria-disabled:bg-bg-primary-disable aria-disabled:text-text-disabled",

	secondary:
		"text-text-secondary hover:bg-bg-secondary-hover active:bg-bg-secondary-active aria-disabled:bg-bg-disabled aria-disabled:text-text-disabled aria-disabled:border-border-disabled",

	outline:
		"border border-border-primary text-text-primary hover:bg-bg-primary-subdued active:bg-bg-primary-subdued-hover aria-disabled:bg-transparent aria-disabled:border-border-disabled aria-disabled:text-text-disabled",

	danger:
		"bg-bg-error text-text-on-primary hover:bg-bg-error-hover active:bg-bg-error-active aria-disabled:bg-bg-disabled aria-disabled:text-text-disabled",

	link: "text-text-primary hover:underline active:opacity-80 aria-disabled:no-underline aria-disabled:text-text-disabled",
};

export { baseClasses, sizeClasses, iconOnlySizeClasses, variantClasses };
