import { Card } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuClock, LuMapPin } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { Separator } from "@heroui/react";

import { Button, Chip } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { formatDate } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

interface EventCardProps {
	event: Event;
}

export const EventCard = ({ event }: EventCardProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const navigate = useNavigate();

	const startDate = event.start_date ? formatDate(event.start_date, language) : null;

	const price =
		Number(event.price) === 0 ? t("EventCard.free") : formatPrice(event.price, language);

	return (
		<Card className="group relative flex h-100 sm:h-125 flex-col justify-end overflow-hidden rounded-2xl border shadow-raised transition-all duration-700 hover:scale-101 hover:shadow-overlay">
			{event.cover_image && (
				<img
					src={event.cover_image}
					alt={event.title}
					loading="lazy"
					decoding="async"
					className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
				/>
			)}

			<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-surface-raised/95 via-40% to-surface-raised/10" />

			<div className="z-content flex flex-col gap-4">
				<Card.Header className="flex-row items-start justify-between gap-3 p-0">
					<span className="rounded-full px-3 py-1 text-xs font-medium border-thin border-inverse/20 bg-inverse/15 backdrop-blur-md">
						{event.categories?.categorie_name ?? t("EventCard.uncategorized")}
					</span>

					<Chip
						radius="full"
						className="bg-highlight px-3 py-1 text-sx font-bold text-on-highlight shadow-raised"
					>
						{price}
					</Chip>
				</Card.Header>

				<Card.Content className="flex-col gap-3 p-0">
					<Card.Title className="line-clamp-2 font-display text-xl font-semibold">
						{event.title}
					</Card.Title>

					<div className="flex items-center gap-4">
						{startDate && (
							<div className="flex flex-col items-center px-3 py-2">
								<span className="text-xl font-bold text-default">
									{startDate.day}
								</span>
								<span className="text-xs font-semibold text-highlight">
									{startDate.month}
								</span>
							</div>
						)}

						<Separator orientation="vertical" variant="secondary" />

						<div className="flex min-w-0 flex-col gap-2">
							{startDate && (
								<Card.Description className="flex items-center gap-2">
									<LuClock size={16} />
									<span>{startDate.time}</span>
								</Card.Description>
							)}

							<Card.Description className="flex items-center gap-2">
								<LuMapPin size={16} />
								<span className="truncate">
									{event.event_location ?? t("EventCard.locationNotProvided")}
								</span>
							</Card.Description>
						</div>
					</div>
				</Card.Content>

				<Card.Footer className="p-0">
					<Button
						onClick={() => navigate(ROUTES.EVENT_DETAILS.replace(":id", event.id))}
						className="w-full text-sm"
					>
						{t("EventCard.viewEvent")}
						<LuArrowRight
							size={20}
							className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
						/>
					</Button>
				</Card.Footer>
			</div>
		</Card>
	);
};

export default EventCard;
