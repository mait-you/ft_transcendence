import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
dayjs.extend(isoWeek);

import { EventCard } from "@/components/events/EventCard";
import { Pagination, ResultsState, Tabs, type TabItem } from "@/components/ui";
import { useEventPage } from "@/hooks";
import type { EventFilters } from "@/types";

type EventTab = "weekend" | "week" | "today" | "month";

const getTabFilters = (tab: EventTab): EventFilters => {
	const now = dayjs();

	const ranges = {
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
		sort: "start_date:asc",
	};
};

export const HomeEventTabs = () => {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState<EventTab>("weekend");
	const [page, setPage] = useState(1);

	const filters = useMemo(() => getTabFilters(activeTab), [activeTab]);
	const { events, meta: pagination, loading, error, refetch } = useEventPage(filters, page, 3);

	const tabs: TabItem[] = [
		{ id: "weekend", label: t("HomeEventTabs.thisWeekend") },
		{ id: "today", label: t("HomeEventTabs.today") },
		{ id: "week", label: t("HomeEventTabs.thisWeek") },
		{ id: "month", label: t("HomeEventTabs.thisMonth") },
	];

	return (
		<section className="flex flex-col gap-6 text-start">
			<Tabs
				label={t("HomeEventTabs.label")}
				variant="default"
				fitContent
				items={tabs}
				selectedKey={activeTab}
				onSelectionChange={(key) => {
					setActiveTab(String(key) as EventTab);
					setPage(1);
				}}
				className="max-w-full"
			/>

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
