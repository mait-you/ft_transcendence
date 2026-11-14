import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { Chip } from "@/components/ui";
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

	const startDate = formatDateShort(event.start_date, language);
	const endDate = formatDateShort(event.end_date, language);

	const date = startDate === endDate ? startDate : `${startDate} - ${endDate}`;
	return (
		<article className="overflow-hidden rounded-lg border-thin border-default bg-surface-raised shadow-raised">
			{event.cover_image && (
				<img
					src={event.cover_image}
					alt={event.title}
					loading="lazy"
					decoding="async"
					className="h-48 w-full object-cover"
				/>
			)}

			<div className="flex flex-col gap-3 p-4">
				<div className="flex items-center justify-between">
					<Chip variant="secondary" size="sm">
						{event.categories?.categorie_name ?? t("EventCard.uncategorized")}
					</Chip>

					{Number(event.price) === 0 && (
						<Chip color="success" variant="secondary" size="sm">
							{t("EventCard.free")}
						</Chip>
					)}
				</div>

				<h3 className="text-lg font-semibold text-primary">{event.title}</h3>

				<p className="text-sm text-secondary">{date}</p>

				<p className="text-sm text-secondary">
					{event.event_location ?? t("EventCard.locationNotProvided")}
				</p>

				<div className="flex items-center justify-between">
					<p className="font-semibold text-primary">
						{formatPrice(event.price, language)}
					</p>

					<Link
						to={ROUTES.EVENT_DETAILS.replace(":id", event.id)}
						className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-on-bold transition-colors hover:bg-primary-hovered active:bg-primary-pressed"
					>
						{t("EventCard.viewEvent")}
					</Link>
				</div>
			</div>
		</article>
	);
};

export default EventCard;
