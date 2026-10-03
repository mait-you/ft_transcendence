import { Button, Badge } from "@/components/ui";
import formatDate from "@/utils/formatDate";
import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
	return (
		<article className="overflow-hidden rounded-lg border-thin border-border-default bg-bg-default shadow-xl">
			<img
				src={event.cover_image}
				alt={event.title}
				loading="lazy"
				decoding="async"
				className="h-48 w-full object-cover"
			/>

			<div className="flex flex-col gap-3 p-4">
				<div className="flex items-center justify-between">
					<Badge variant="secondary" size="sm">
						{event.categorie_name}
					</Badge>

					{Number(event.price) === 0 && (
						<Badge variant="success" size="sm">
							Free
						</Badge>
					)}
				</div>

				<h3 className="text-lg font-semibold text-text-primary">{event.title}</h3>

				<p className="text-sm text-text-secondary">{formatDate(event.event_date)}</p>

				<p className="text-sm text-text-secondary">{event.event_location}</p>

				<div className="flex items-center justify-between">
					<p className="font-semibold text-text-primary">
						{Number(event.price) === 0 ? "Free" : `$${event.price}`}
					</p>

					<Button as={Link} to={`/events/${event.id}`} size="sm">
						View Event
					</Button>
				</div>
			</div>
		</article>
	);
};

export default EventCard;
