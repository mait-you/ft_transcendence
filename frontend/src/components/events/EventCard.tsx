import { Card } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuCalendar, LuMapPin } from "react-icons/lu";
// import { Glass } from "glisse";
import { useNavigate } from "react-router-dom";

import { Button, Chip } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { formatDateShort } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

interface EventCardProps {
	event: Event;
}

export const EventCard = ({ event }: EventCardProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const navigate = useNavigate();

	const startDate = formatDateShort(event.start_date, language);
	const endDate = formatDateShort(event.end_date, language);
	const date = startDate === endDate ? startDate : `${startDate} - ${endDate}`;
	const price =
		Number(event.price) === 0 ? t("EventCard.free") : formatPrice(event.price, language);

	return (
		<Card className="group relative flex justify-end aspect-4/5 flex-col overflow-hidden rounded-2xl border shadow-raised transition-shadow duration-700 hover:shadow-overlay">
			{event.cover_image && (
				<img
					src={event.cover_image}
					alt={event.title}
					loading="lazy"
					decoding="async"
					className="absolute inset-0 size-full object-cover transition-transform group-hover:scale-105"
				/>
			)}

			<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-surface-raised/90 to-surface-raised/10" />

			<div className="flex flex-col z-content">
				<Card.Header className="flex-row items-start justify-between gap-2 p-2">
					<span className="rounded-full px-3 py-1 text-xs font-medium border-thin border-white/20 bg-white/15 text-white backdrop-blur-md">
						{event.categories?.categorie_name ?? t("EventCard.uncategorized")}
					</span>
					<Chip className="bg-neutral-0 px-3 py-1 font-bold text-primary shadow-raised">
						{price}
					</Chip>
				</Card.Header>

				<Card.Content className="flex-col gap-2 p-2">
					<Card.Title className="font-display text-xl font-semibold">
						{event.title}
					</Card.Title>

					{event.start_date && event.end_date && (
						<Card.Description className="flex items-center gap-2">
							<LuCalendar size={20} />
							<span>{date}</span>
						</Card.Description>
					)}

					<Card.Description className="flex items-center gap-2">
						<LuMapPin size={20} />
						<span className="truncate">
							{event.event_location ?? t("EventCard.locationNotProvided")}
						</span>
					</Card.Description>
				</Card.Content>

				<Card.Footer className="pt-2">
					<Button
						onClick={() => navigate(ROUTES.EVENT_DETAILS.replace(":id", event.id))}
						className="group w-full text-sm"
					>
						{t("EventCard.viewEvent")}
						<LuArrowRight
							size={20}
							className="transition-transform group-hover:translate-x-1  rtl:group-hover:-translate-x-1 rtl:-scale-x-100 "
						/>
					</Button>
				</Card.Footer>
			</div>
		</Card>
	);
};

export default EventCard;
