import type { ReactNode } from "react";
import { ROUTES } from "@/constants";
import { LuPlus } from "react-icons/lu";
import { Button } from "@/components/ui";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export interface PageHeaderProps {
	title?: string;
	subtitle?: string;
	secondaryAction?: ReactNode;
}

export const PageHeader = ({ title, subtitle, secondaryAction }: PageHeaderProps) => {
	const { t } = useTranslation();
	const navigate = useNavigate();

	return (
		<div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-10">
			<div>
				<span className="text-xs font-medium text-primary uppercase tracking-wider">
					{t("PageHeader.workspaceBadge")}
				</span>
				<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
					{title ?? t("PageHeader.title")}
				</h1>
				<p className="text-tertiary">{subtitle ?? t("PageHeader.subtitle")}</p>
			</div>
			<div className="flex flex-wrap items-center gap-3">
				{secondaryAction}
				<Button
					variant="primary"
					size="md"
					onClick={() => navigate(ROUTES.DASHBOARD_CREATE_EVENT)}
				>
					<LuPlus className="size-4" aria-hidden="true" />
					{t("PageHeader.createButton")}
				</Button>
			</div>
		</div>
	);
};
