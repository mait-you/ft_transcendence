import { Card } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { LuMapPin } from "react-icons/lu";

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

	return (
		<Card className="overflow-hidden flex bg-surface-raised p-0 hover:bg-surface-raised-hovered">
			<Card.Header className="relative">
				{event.cover_image && (
					<img
						src={event.cover_image}
						alt={event.title}
						loading="lazy"
						decoding="async"
						className="h-48 w-full object-cover"
					/>
				)}

				<div className="absolute bottom-0 flex w-full items-center justify-between p-2">
					<Chip variant="secondary" size="sm">
						{event.categories?.categorie_name ?? t("EventCard.uncategorized")}
					</Chip>

					{Number(event.price) === 0 && (
						<Chip color="success" variant="secondary" size="sm">
							{t("EventCard.free")}
						</Chip>
					)}
				</div>
			</Card.Header>

			<Card.Content className="gap-3 p-4">
				<Card.Title>{event.title}</Card.Title>

				{event.start_date && event.end_date && (
					<Card.Description>
						Start from : {startDate} To : {endDate}
					</Card.Description>
				)}

				<Card.Description className="flex items-center gap-2 ">
					<LuMapPin size={16} />
					<span>{event.event_location ?? t("EventCard.locationNotProvided")}</span>
				</Card.Description>
			</Card.Content>

			<Card.Footer className="flex-row items-center justify-between p-4 pt-0">
				<p className="font-semibold text-primary">{formatPrice(event.price, language)}</p>

				<Button
					variant="primary"
					size="sm"
					onClick={() => navigate(ROUTES.EVENT_DETAILS.replace(":id", event.id))}
				>
					{t("EventCard.viewEvent")}
				</Button>
			</Card.Footer>
		</Card>
	);
};

export default EventCard;
