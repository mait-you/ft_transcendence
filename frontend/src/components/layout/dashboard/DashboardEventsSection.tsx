import type { ReactNode } from "react";
import { Card, Separator } from "@heroui/react";
import { LuArrowRight } from "react-icons/lu";

import { Button, ResultsState } from "@/components/ui";
import type { ResultTypes } from "@/components/layout/dashboard/events/DataTable";

export interface DashboardEventsSectionProps {
	title: string;
	subtitle: string;
	viewAllLabel: string;
	onViewAll: () => void;
	resultsStatus: ResultTypes;
	isEmpty: boolean;
	emptyMessage: string;
	children: ReactNode;
}

export const DashboardEventsSection = ({
	title,
	subtitle,
	viewAllLabel,
	onViewAll,
	resultsStatus,
	isEmpty,
	emptyMessage,
	children,
}: DashboardEventsSectionProps) => {
	return (
		<Card className="rounded-lg border-thin border-solid border-default bg-surface-raised p-4 shadow-raised sm:p-6">
			<Card.Header className="flex flex-wrap items-start justify-between gap-3 p-0">
				<div>
					<Card.Title className="font-display text-xl font-semibold text-default">
						{title}
					</Card.Title>
					<Card.Description className="mt-1 text-sm text-secondary">
						{subtitle}
					</Card.Description>
				</div>

				<Button variant="ghost-soft" size="sm" className="text-primary" onClick={onViewAll}>
					<span>{viewAllLabel}</span>
					<LuArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
				</Button>
			</Card.Header>

			<Separator className="my-4" />

			<Card.Content className="p-0">
				<ResultsState
					loading={resultsStatus === "loading"}
					isEmpty={isEmpty}
					emptyMessage={emptyMessage}
					layout="list"
					skeletonCount={3}
					skeletonClassName="h-20 min-w-full bg-surface-sunken"
				>
					<div className="flex flex-col divide-y divide-default">{children}</div>
				</ResultsState>
			</Card.Content>
		</Card>
	);
};

export default DashboardEventsSection;
