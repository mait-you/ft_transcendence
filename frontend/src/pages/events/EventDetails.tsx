import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { formatDate } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";
import { useEventDetails } from "@/hooks";

import { Avatar, Badge, Alert } from "@/components/ui";

export const EventDetails = () => {
	const { t } = useTranslation();
	const { id } = useParams();
	const { event, loading, error } = useEventDetails(id);

	if (loading) {
		return (
			<section className="px-4 py-16 text-center">
				<Alert variant="info">{t("events.details.loading")}</Alert>
			</section>
		);
	}

	if (error || !event) {
		return (
			<section className="flex flex-1 items-center justify-center bg-bg-secondary px-4 py-16">
				<div className="w-full max-w-md">
					<Alert variant="error" title={t("events.details.errorTitle")}>
						{error ?? t("events.details.notFound")}
					</Alert>
				</div>
			</section>
		);
	}

	return (
		<section className="flex flex-1 bg-bg-secondary px-4 py-10 md:px-8 md:py-16 lg:py-24">
			<div className="mx-auto w-full max-w-7xl">
				{event.cover_image && (
					<div className="overflow-hidden rounded-lg">
						<img
							src={event.cover_image}
							alt={event.title}
							className="h-64 w-full object-cover sm:h-80 lg:h-96"
						/>
					</div>
				)}

				<div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-3 lg:grid-rows-2">
					<div className="lg:col-span-2">
						<div className="flex items-center gap-3">
							<Badge variant="secondary">
								{event.categories?.categorie_name ?? t("events.card.uncategorized")}
							</Badge>
						</div>

						<h1 className="mt-3 text-3xl font-bold text-text-primary sm:text-4xl">
							{event.title}
						</h1>

						<p className="mt-6 leading-7 text-text-secondary">
							{event.event_desc ?? t("events.details.noDescription")}
						</p>

						<Alert variant="info" className="mt-6">
							{t("events.details.arrivalNotice")}
						</Alert>
					</div>

					<div className="grid justify-items-center items-center gap-6 rounded-lg border-thin border-border-default bg-bg-default p-3 sm:grid-cols-3 lg:col-span-2">
						<div>
							<p className="text-sm text-text-secondary">
								{t("events.details.date")}
							</p>
							<p className="mt-2 font-medium text-text-primary">
								{formatDate(event.start_date)} - {formatDate(event.end_date)}
							</p>
						</div>

						<div>
							<p className="text-sm text-text-secondary">
								{t("events.details.location")}
							</p>
							<p className="mt-2 font-medium text-text-primary">
								{event.event_location ?? t("events.card.locationNotProvided")}
							</p>
						</div>

						<div>
							<p className="text-sm text-text-secondary">
								{t("events.details.price")}
							</p>
							<p className="mt-2 font-medium text-text-primary">
								{Number(event.price) === 0 ? (
									<Badge variant="success" size="sm">
										{t("events.card.free")}
									</Badge>
								) : (
									formatPrice(event.price)
								)}
							</p>
						</div>
					</div>

					<div className="flex gap-2 h-full flex-col items-center justify-center rounded-lg border-thin border-border-default bg-bg-default p-8 text-center lg:col-start-3 lg:row-start-1 lg:row-span-2">
						<p className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
							{t("events.details.organizer")}
						</p>

						<Avatar
							name={event.users.display_name}
							src={event.users.avatar_url ?? undefined}
							size="xl"
							variant="secondary"
						/>

						<p className="mt-5 text-lg font-semibold text-text-primary">
							{event.users.display_name}
						</p>

						<p className="mt-1 w-full truncate text-sm text-text-secondary">
							{event.users.email}
						</p>

						<div className="my-6 h-px w-full bg-border-default" />

						<a
							href={`mailto:${event.users.email}`}
							className="w-full rounded-lg border-thin border-border-default px-4 py-2.5 text-center text-sm font-medium text-text-primary transition hover:opacity-70"
						>
							{t("events.details.contactOrganizer")}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};
export default EventDetails;
