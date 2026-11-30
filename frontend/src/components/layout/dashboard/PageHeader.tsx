import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export interface PageHeaderProps {
	title: string;
	subtitle: string;
	children?: ReactNode;
}

export const PageHeader = ({ title, subtitle, children }: PageHeaderProps) => {
	const { t } = useTranslation();

	return (
		<div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-10">
			<div>
				<span className="text-xs font-medium text-primary uppercase tracking-wider">
					{t("PageHeader.workspaceBadge")}
				</span>
				<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
					{title}
				</h1>
				<p className="text-tertiary">{subtitle}</p>
			</div>
			<div className="flex flex-wrap items-center gap-3">{children}</div>
		</div>
	);
};
