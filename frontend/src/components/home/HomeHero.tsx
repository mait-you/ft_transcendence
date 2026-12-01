import { useState } from "react";
import { Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCalendar, LuMapPin } from "react-icons/lu";
import { Link } from "react-router-dom";

import { Chip } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { formatDate } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

interface HomeHeroProps {
	event: Event | null;
	loading: boolean;
}

export const HomeHero = ({ event, loading }: HomeHeroProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

	const startDate = event?.start_date ? formatDate(event.start_date, language) : null;
	const price = event
		? Number(event.price) === 0
			? t("EventCard.free")
			: formatPrice(event.price, language)
		: null;
	const showCoverImage = Boolean(event?.cover_image) && failedImageUrl !== event?.cover_image;

	return (
		<section className="relative isolate bg-surface-raised/20 rounded-3xl border-thin border-secondary shadow-raised backdrop-blur-xs">
			<div className="absolute -start-24 -top-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl" />
			<div className="absolute -bottom-32 end-1/3 -z-10 size-72 rounded-full bg-highlight/10 blur-3xl" />

			<div className="grid grid-cols-1 items-center gap-6 p-4 lg:grid-cols-2">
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
				</div>
				<div>
					{loading && <Skeleton className="min-h-72 w-full rounded-2xl lg:min-h-88" />}

					{!loading && event && (
						<Link
							to={ROUTES.EVENT_DETAILS.replace(":id", event.id)}
							className="group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border-thin border-secondary bg-surface-raised p-4 text-start shadow-raised transition-all duration-500 hover:shadow-overlay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focused lg:min-h-88"
						>
							{showCoverImage && event.cover_image && (
								<img
									src={event.cover_image}
									alt={event.title}
									decoding="async"
									onError={() => setFailedImageUrl(event.cover_image)}
									className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
								/>
							)}

							<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-surface-raised/95 via-40% to-surface-raised/10" />

							<div className="relative z-content flex justify-end">
								<Chip
									radius="full"
									className="bg-highlight px-3 py-1 text-xs font-bold text-on-highlight shadow-raised"
								>
									{price}
								</Chip>
							</div>

							<div className="relative z-content flex flex-col gap-2">
								<h2 className="line-clamp-2 font-display text-xl font-semibold text-default sm:text-2xl">
									{event.title}
								</h2>

								{startDate && (
									<p className="flex items-center gap-2 text-sm text-secondary">
										<LuCalendar size={16} className="shrink-0" />
										<span>{`${startDate.day} ${startDate.month} ${startDate.year}, ${startDate.time}`}</span>
									</p>
								)}

								<p className="flex items-center gap-2 text-sm text-secondary">
									<LuMapPin size={16} className="shrink-0" />
									<span className="truncate">
										{event.event_location ?? t("EventCard.locationNotProvided")}
									</span>
								</p>
							</div>
						</Link>
					)}
				</div>
			</div>
		</section>
	);
};

export default HomeHero;
