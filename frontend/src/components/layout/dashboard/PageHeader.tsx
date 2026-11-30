import type { ReactNode } from "react";

export interface PageHeaderProps {
	badge?: ReactNode;
	title?: ReactNode;
	subtitle?: ReactNode;
	action?: ReactNode;
	className?: string;
}

export const PageHeader = ({ badge, title, subtitle, action, className = "" }: PageHeaderProps) => {
	return (
		<div
			className={`flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-10 ${className}`}
		>
			<div>
				{badge && (
					<span className="text-xs font-medium text-primary uppercase tracking-wider">
						{badge}
					</span>
				)}
				{title && (
					<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
						{title}
					</h1>
				)}
				{subtitle && <p className="text-tertiary">{subtitle}</p>}
			</div>
			{action && <div>{action}</div>}
		</div>
	);
};

export default PageHeader;
