import { LuInfo, LuCircleCheck, LuTriangleAlert, LuCircleAlert, LuX } from "react-icons/lu";

const variants = {
	info: {
		container: "bg-bg-primary-subdued border-border-primary/40 text-text-primary",
		icon: LuInfo,
		iconColor: "text-icon-primary",
	},
	success: {
		container: "bg-bg-success-subdued border-border-success/40 text-text-success",
		icon: LuCircleCheck,
		iconColor: "text-icon-success",
	},
	warning: {
		container: "bg-bg-warning-subdued border-border-warning/40 text-text-warning",
		icon: LuTriangleAlert,
		iconColor: "text-icon-warning",
	},
	error: {
		container: "bg-bg-error-subdued border-border-error/40 text-text-error",
		icon: LuCircleAlert,
		iconColor: "text-icon-error",
	},
	neutral: {
		container: "bg-bg-secondary border-border-default text-text-default",
		icon: LuInfo,
		iconColor: "text-icon-secondary",
	},
};

variants.primary = variants.info;
variants.danger = variants.error;

const Alert = ({
	children,
	variant = "info",
	title,
	icon = true,
	onClose,
	className = "",
	...props
}) => {
	const current = variants[variant] ?? variants.info;
	const VariantIcon = current.icon;

	return (
		<div
			role="alert"
			className={`flex items-start gap-3 rounded-lg border-thin p-4 ${current.container} ${className}`}
			{...props}
		>
			{icon && (
				<span className={`shrink-0 mt-0.5 ${current.iconColor}`}>
					{typeof icon === "boolean" ? (
						<VariantIcon className="size-icon-md" strokeWidth="var(--icon-stroke-width)" />
					) : (
						icon
					)}
				</span>
			)}

			<div className="flex-1 text-sm leading-relaxed">
				{title && <h5 className="font-semibold mb-1">{title}</h5>}
				<div>{children}</div>
			</div>

			{onClose && (
				<button
					type="button"
					onClick={onClose}
					aria-label="Dismiss alert"
					className="shrink-0 rounded-md p-1 opacity-70 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-primary cursor-pointer"
				>
					<LuX className="size-icon-sm" strokeWidth="var(--icon-stroke-width)" />
				</button>
			)}
		</div>
	);
};

export default Alert;
