import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
dayjs.extend(isoWeek);

import { EventCard } from "@/components/events/EventCard";
import { Pagination, ResultsState, Tabs, type TabItem } from "@/components/ui";
import { useEventPage } from "@/hooks";
import type { EventFilters } from "@/types";

type EventTab = "all" | "weekend" | "week" | "today" | "month";

const getTabFilters = (tab: EventTab, categoryId?: string): EventFilters => {
	if (tab === "all") {
		return {
			upcoming: true,
			categoryId,
			sort: "start_date:asc",
		};
	}

	const now = dayjs();

	const ranges: Record<Exclude<EventTab, "all">, [dayjs.Dayjs, dayjs.Dayjs]> = {
		weekend: [now.isoWeekday(6).startOf("day"), now.isoWeekday(7).endOf("day")],
		week: [now.startOf("isoWeek"), now.endOf("isoWeek")],
		today: [now.startOf("day"), now.endOf("day")],
		month: [now.startOf("month"), now.endOf("month")],
	};

	const [from, to] = ranges[tab];

	return {
		upcoming: true,
		from: from.toISOString(), // UTC, ending with Z
		to: to.toISOString(), // UTC, ending with Z
		categoryId,
		sort: "start_date:asc",
	};
};

export interface HomeEventTabsProps {
	categoryId?: string;
}

export const HomeEventTabs = ({ categoryId }: HomeEventTabsProps) => {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState<EventTab>("all");
	const filterKey = `${activeTab}:${categoryId ?? ""}`;

	const [paginationState, setPaginationState] = useState({
		key: filterKey,
		page: 1,
	});

	// reset to page 1 if the filters differ.
	const page = paginationState.key === filterKey ? paginationState.page : 1;
	const setPage = (page: number) => {
		setPaginationState({ key: filterKey, page });
	};

	const filters = useMemo(() => getTabFilters(activeTab, categoryId), [activeTab, categoryId]);
	const { events, meta: pagination, loading, error, refetch } = useEventPage(filters, page, 3);

	const tabs: TabItem[] = [
		{ id: "all", label: t("HomeEventTabs.allUpcoming") },
		{ id: "weekend", label: t("HomeEventTabs.thisWeekend") },
		{ id: "today", label: t("HomeEventTabs.today") },
		{ id: "week", label: t("HomeEventTabs.thisWeek") },
		{ id: "month", label: t("HomeEventTabs.thisMonth") },
	];

	return (
		<section className="flex flex-col gap-6 text-start">
			<div className="flex justify-center">
				<Tabs
					label={t("HomeEventTabs.label")}
					variant="default"
					size="lg"
					fitContent
					items={tabs}
					selectedKey={activeTab}
					onSelectionChange={(key) => setActiveTab(String(key) as EventTab)}
					className="max-w-full"
				/>
			</div>
			<ResultsState
				loading={loading}
				error={error ? { message: t("Home.eventsError") } : null}
				isEmpty={events.length === 0}
				emptyMessage={t("Home.eventsEmpty")}
				layout="grid"
				skeletonClassName="h-100 rounded-2xl sm:h-125"
				skeletonCount={3}
				onRetry={refetch}
			>
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{events.map((event) => (
						<EventCard key={event.id} event={event} />
					))}
				</div>
			</ResultsState>

			<div className="mt-4 flex min-h-9 items-center justify-center md:min-h-8">
				{pagination.totalPages > 1 && (
					<Pagination
						page={page}
						totalPages={pagination.totalPages}
						onPageChange={setPage}
					/>
				)}
			</div>
		</section>
	);
};

export default HomeEventTabs;
