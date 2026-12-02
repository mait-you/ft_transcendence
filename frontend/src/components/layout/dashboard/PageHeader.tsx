import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export interface PageHeaderProps {
	badge?: ReactNode;
	title?: ReactNode;
	subtitle?: ReactNode;
	action?: ReactNode;
	children?: ReactNode;
	className?: string;
}

export const PageHeader = ({
	badge,
	title,
	subtitle,
	action,
	children,
	className = "",
}: PageHeaderProps) => {
	const { t } = useTranslation();

	const renderedBadge = badge !== undefined ? badge : t("PageHeader.workspaceBadge");
	const actions = children ?? action;

	return (
		<div
			className={`flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-10 ${className}`}
		>
			<div>
				{renderedBadge && (
					<span className="text-xs font-medium text-primary uppercase tracking-wider">
						{renderedBadge}
					</span>
				)}
				{title && (
					<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
						{title}
					</h1>
				)}
				{subtitle && <p className="text-tertiary">{subtitle}</p>}
			</div>
			{actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
		</div>
	);
};

export default PageHeader;
