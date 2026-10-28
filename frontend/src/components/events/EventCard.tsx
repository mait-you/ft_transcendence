import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui";
import { ROUTES } from "@/constants";
import { formatDateShort } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

import type { Event } from "@/types";

interface EventCardProps {
	event: Event;
}

const EventCard = ({ event }: EventCardProps) => {
	const { t } = useTranslation();

	const startDate = formatDateShort(event.start_date);
	const endDate = formatDateShort(event.end_date);

	const date = startDate === endDate ? startDate : `${startDate} - ${endDate}`;
	return (
		<article className="overflow-hidden rounded-lg border-thin border-border-default bg-bg-default shadow-xl">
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
					<Badge variant="secondary" size="sm">
						{event.categories?.categorie_name ?? "Uncategorized"}
					</Badge>

					{Number(event.price) === 0 && (
						<Badge variant="success" size="sm">
							{t("events.card.free")}
						</Badge>
					)}
				</div>

				<h3 className="text-lg font-semibold text-text-primary">{event.title}</h3>

				<p className="text-sm text-text-secondary">
					<p className="text-sm text-text-secondary">{date}</p>
				</p>

				<p className="text-sm text-text-secondary">
					{event.event_location ?? t("events.card.locationNotProvided")}
				</p>

				<div className="flex items-center justify-between">
					<p className="font-semibold text-text-primary">{formatPrice(event.price)}</p>

					<Link
						to={ROUTES.EVENT_DETAILS.replace(":id", event.id)}
						className="inline-flex h-8 items-center justify-center rounded-md bg-bg-primary px-3 text-sm font-medium text-text-on-primary transition-colors hover:bg-bg-primary-hover"
					>
						{t("events.card.viewEvent")}
					</Link>
				</div>
			</div>
		</article>
	);
};

export default EventCard;
