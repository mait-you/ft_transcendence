import { Card } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuCalendar, LuMapPin } from "react-icons/lu";

import { Link } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { formatDateShort } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

interface EventCardProps {
	event: Event;
}

const glass = "border-thin border-white/20 bg-white/15 text-white backdrop-blur-md";

export const EventCard = ({ event }: EventCardProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();

	const startDate = formatDateShort(event.start_date, language);
	const endDate = formatDateShort(event.end_date, language);
	const date = startDate === endDate ? startDate : `${startDate} - ${endDate}`;
	const price =
		Number(event.price) === 0 ? t("EventCard.free") : formatPrice(event.price, language);

	return (
		<Card className="group relative isolate flex aspect-[4/5] w-full flex-col overflow-hidden rounded-2xl border-thin border-default bg-surface-sunken p-0 text-start shadow-raised transition-shadow duration-300 hover:shadow-overlay">
			{/* Background image (or brand gradient fallback) */}
			{event.cover_image ? (
				<img
					src={event.cover_image}
					alt={event.title}
					loading="lazy"
					decoding="async"
					className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
				/>
			) : (
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-400 via-indigo-600 to-indigo-900"
				/>
			)}

			<div
				aria-hidden="true"
				className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/10"
			/>

			{/* Top: category + price */}
			<Card.Header className="flex flex-row items-start justify-between gap-2 p-4">
				<span className={`truncate rounded-full px-3 py-1 text-xs font-medium ${glass}`}>
					{event.categories?.categorie_name ?? t("EventCard.uncategorized")}
				</span>
				<span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-600 shadow-raised">
					{price}
				</span>
			</Card.Header>

			{/* Bottom: info */}
			<Card.Content className="mt-auto flex flex-col gap-2 px-4 pb-2">
				<Card.Title className="line-clamp-2 font-display text-xl font-semibold leading-tight text-white">
					{event.title}
				</Card.Title>

				{event.start_date && event.end_date && (
					<Card.Description className="flex items-center gap-1.5 text-sm text-white/80">
						<LuCalendar className="size-4 shrink-0" aria-hidden="true" />
						<span>{date}</span>
					</Card.Description>
				)}

				<Card.Description className="flex items-center gap-1.5 text-sm text-white/80">
					<LuMapPin className="size-4 shrink-0" aria-hidden="true" />
					<span className="truncate">
						{event.event_location ?? t("EventCard.locationNotProvided")}
					</span>
				</Card.Description>
			</Card.Content>

			<Card.Footer className="p-4 pt-2">
				<Link
					href={ROUTES.EVENT_DETAILS.replace(":id", event.id)}
					className={`w-full justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium no-underline transition-colors hover:border-transparent hover:bg-primary hover:no-underline data-[hovered=true]:no-underline active:bg-primary-pressed ${glass}`}
				>
					{t("EventCard.viewEvent")}
					<LuArrowRight
						className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
						aria-hidden="true"
					/>
				</Link>
			</Card.Footer>
		</Card>
	);
};

export default EventCard;
