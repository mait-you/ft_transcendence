import { useCallback, useEffect, useState } from "react";
import { Spinner } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { useLocation, useSearchParams } from "react-router-dom";

import { EventDetailsModal } from "@/components/events/EventDetailsModal";
import { EventModalMessage } from "@/components/events/EventModalMessage";
import { ResultsState } from "@/components/ui";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeBenefits } from "@/components/home/HomeBenefits";
import { HomeCategories } from "@/components/home/HomeCategories";
import { HomeEventTabs } from "@/components/home/HomeEventTabs";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeHowItWorks } from "@/components/home/HomeHowItWorks";
import { HomeOrganizerBanner } from "@/components/home/HomeOrganizerBanner";
import { HomeSearch } from "@/components/home/HomeSearch";
import { useEventDetails, useEventFilters, useEventPage } from "@/hooks";
import type { EventFilters } from "@/types";

const UPCOMING_EVENTS_FILTERS: EventFilters = { upcoming: true };

export const Home = () => {
	const { t } = useTranslation();
	const { events, loading, error, refetch } = useEventPage(UPCOMING_EVENTS_FILTERS, 1, 10);
	const [randomValue] = useState(() => Math.random());
	const [categoryId, setCategoryId] = useState<string>();
	const { hash } = useLocation();
	const [searchParams, setSearchParams] = useSearchParams();

	useEffect(() => {
		if (!hash) {
			return;
		}
		const target = document.getElementById(hash.slice(1));
		target?.scrollIntoView({ behavior: "smooth" });
	}, [hash]);
	const eventId = searchParams.get("event") ?? undefined;
	const checkout = searchParams.get("checkout");
	const checkoutSessionId = searchParams.get("session_id") ?? undefined;
	const {
		event,
		loading: eventLoading,
		error: eventError,
		notFound: eventNotFound,
		refetch: refetchEvent,
	} = useEventDetails(eventId);
	const filters = useEventFilters();

	const clearEventParams = useCallback(() => {
		const nextParams = new URLSearchParams(searchParams);
		nextParams.delete("event");
		nextParams.delete("checkout");
		nextParams.delete("session_id");
		setSearchParams(nextParams, { replace: true });
	}, [searchParams, setSearchParams]);

	const featuredEvent =
		!error && events.length > 0 ? events[Math.floor(randomValue * events.length)] : null;

	return (
		<>
			<div className="max-w-page mx-auto flex w-full flex-col gap-16 px-4 py-12 md:gap-20 md:py-16">
				<HomeHero
					event={featuredEvent}
					loading={loading}
					error={error}
					onRetry={refetch}
					search={
						<HomeSearch
							state={filters.state}
							onChange={filters.setFilter}
							onClear={filters.reset}
						/>
					}
				/>
				<HomeAbout />
				<div id="events" className="flex scroll-mt-24 flex-col gap-8">
					<HomeCategories selectedId={categoryId} onSelect={setCategoryId} />
					<HomeEventTabs
						categoryId={categoryId}
						advancedFilters={filters.filters}
						onClearDateRange={() => filters.setFilter("date", { kind: "any" })}
					/>
				</div>
				<HomeHowItWorks />
				<HomeBenefits />
				<HomeOrganizerBanner />
			</div>
			{eventId &&
				(eventLoading || eventError || !event ? (
					<EventModalMessage
						isOpen
						onOpenChange={(isOpen) => !isOpen && clearEventParams()}
						label={eventLoading ? t("Home.loadingEvent") : t("Home.eventUnavailable")}
					>
						<ResultsState
							loading={eventLoading}
							loadingFallback={
								<div className="flex min-h-24 items-center justify-center">
									<Spinner size="lg" aria-label={t("Home.loadingEvent")} />
								</div>
							}
							error={eventError && !eventNotFound ? { message: eventError } : null}
							isEmpty={!event}
							emptyMessage={t("Home.eventUnavailable")}
							onRetry={refetchEvent}
						>
							{null}
						</ResultsState>
					</EventModalMessage>
				) : (
					<EventDetailsModal
						isOpen
						onOpenChange={(isOpen) => !isOpen && clearEventParams()}
						event={event}
						cancelledCheckout={checkout === "cancelled"}
						checkoutSessionId={checkout === "success" ? checkoutSessionId : undefined}
					/>
				))}
		</>
	);
};

export default Home;
