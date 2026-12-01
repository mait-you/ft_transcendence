import type { FormEvent } from "react";
import { Input, Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuMapPin, LuSearch } from "react-icons/lu";
import { Link } from "react-router-dom";

import { Button, Chip, SearchField } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { formatDate } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

interface HomeHeroProps {
	query: string;
	location: string;
	onQueryChange: (value: string) => void;
	onLocationChange: (value: string) => void;
	onSearch: () => void;
	event?: Event;
	eventLoading: boolean;
}

export const HomeHero = ({
	query,
	location,
	onQueryChange,
	onLocationChange,
	onSearch,
	event,
	eventLoading,
}: HomeHeroProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		onSearch();
	};

	const startDate = event ? formatDate(event.start_date, language) : null;
	const price = event
		? Number(event.price) === 0
			? t("EventCard.free")
			: formatPrice(event.price, language)
		: null;
	const showFeatured = eventLoading || event;

	return (
		<section className="relative isolate overflow-hidden rounded-3xl border border-secondary bg-surface-raised shadow-raised">
			<div className="absolute -start-24 -top-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl" />
			<div className="absolute -bottom-32 end-1/3 -z-10 size-72 rounded-full bg-highlight/10 blur-3xl" />

			<div
				className={`grid items-stretch gap-6 p-4 sm:p-6 lg:p-8 ${showFeatured ? "lg:grid-cols-2" : ""}`}
			>
				<div className="flex flex-col justify-center gap-5 py-4 text-start lg:py-10">
					<Chip radius="full" className="w-fit">
						{t("Navbar.brandName")}
					</Chip>

					<h1 className="font-display text-4xl font-bold text-default md:text-5xl lg:text-6xl">
						{t("Footer.discoverEvents")}
					</h1>

					<p className="max-w-md text-md text-secondary lg:text-lg">
						{t("Footer.tagline")}
					</p>

					<form
						onSubmit={handleSubmit}
						className="flex w-full max-w-xl flex-col gap-2 rounded-2xl border border-secondary bg-surface p-2 shadow-raised sm:flex-row sm:items-center"
					>
						<SearchField
							value={query}
							onChange={(value) => onQueryChange(value.slice(0, 255))}
							placeholder={t("Home.searchPlaceholder")}
							aria-label={t("Home.searchPlaceholder")}
							className="min-w-0 flex-1"
						/>
						<div className="relative flex items-center sm:w-44">
							<LuMapPin className="pointer-events-none absolute start-3 size-4 text-tertiary" />
							<Input
								aria-label={t("EventFilters.location")}
								placeholder={t("EventFilters.location")}
								value={location}
								maxLength={255}
								onChange={(e) => onLocationChange(e.target.value)}
								className="w-full ps-9"
							/>
						</div>
						<Button type="submit" className="inline-flex items-center gap-1">
							<LuSearch className="size-4" />
							{t("Home.search")}
						</Button>
					</form>
				</div>

				{eventLoading && <Skeleton className="min-h-80 rounded-2xl lg:min-h-112" />}

				{!eventLoading && event && (
					<Link
						to={ROUTES.EVENT_DETAILS.replace(":id", event.id)}
						className="group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-indigo-500 to-indigo-900 p-4 text-neutral-0 shadow-overlay sm:p-6 lg:min-h-112"
					>
						{event.cover_image && (
							<img
								src={event.cover_image}
								alt={event.title}
								decoding="async"
								className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
							/>
						)}
						<div className="absolute inset-0 bg-linear-to-t from-neutral-1000/90 via-neutral-1000/40 to-transparent" />

						{startDate && (
							<div className="relative flex w-fit flex-col items-center rounded-xl bg-surface-raised px-3 py-2 shadow-raised">
								<span className="text-xl font-bold text-default">
									{startDate.day}
								</span>
								<span className="text-xs font-semibold uppercase text-highlight">
									{startDate.month}
								</span>
							</div>
						)}

						<div className="relative flex flex-col gap-3 rounded-2xl border border-neutral-0/15 bg-neutral-1000/40 p-4 backdrop-blur-md">
							<span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
								<span className="size-2 rounded-full bg-success" />
								{t("EventFilters.upcoming")}
							</span>
							<h2 className="line-clamp-2 font-display text-2xl font-bold md:text-3xl">
								{event.title}
							</h2>
							<p className="flex items-center gap-2 text-sm text-neutral-200">
								<LuMapPin className="size-4 shrink-0" />
								<span className="truncate">
									{event.event_location ?? t("EventCard.locationNotProvided")}
								</span>
							</p>
							<div className="flex items-center justify-between gap-3 border-t border-neutral-0/15 pt-3">
								<span className="text-xl font-bold">{price}</span>
								<span className="inline-flex items-center gap-1 text-sm font-semibold">
									{t("EventCard.viewEvent")}
									<LuArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
								</span>
							</div>
						</div>
					</Link>
				)}
			</div>
		</section>
	);
};

export default HomeHero;
