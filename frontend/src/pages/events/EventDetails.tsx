import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { Alert, Avatar, Chip } from "@/components/ui";
import { useEventDetails, useLanguage } from "@/hooks";
import { formatDate } from "@/utils/formatDate";
import formatPrice from "@/utils/formatPrice";

export const EventDetails = () => {
	const { t } = useTranslation();
	const { id } = useParams();
	const { event, loading, error } = useEventDetails(id);
	const { language } = useLanguage();

	if (loading) {
		return (
			<section className="px-4 py-16 text-center">
				<Alert variant="primary">{t("EventDetails.loading")}</Alert>
			</section>
		);
	}

	if (error || !event) {
		return (
			<section className="flex flex-1 items-center justify-center bg-surface px-4 py-16">
				<div className="w-full max-w-md">
					<Alert variant="danger" title={t("EventDetails.errorTitle")}>
						{error ?? t("EventDetails.notFound")}
					</Alert>
				</div>
			</section>
		);
	}

	const startDate = formatDate(event.start_date, language);
	const endDate = formatDate(event.end_date, language);

	return (
		<section className="flex flex-1 bg-surface px-4 py-10 md:px-8 md:py-16 lg:py-24">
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
							<Chip variant="secondary">
								{event.categories?.categorie_name ??
									t("EventDetails.uncategorized")}
							</Chip>
						</div>

						<h1 className="mt-3 text-3xl font-bold text-primary sm:text-4xl">
							{event.title}
						</h1>

						<p className="mt-6 leading-7 text-secondary">
							{event.event_desc ?? t("EventDetails.noDescription")}
						</p>

						<Alert variant="primary" className="mt-6">
							{t("EventDetails.arrivalNotice")}
						</Alert>
					</div>

					<div className="grid justify-items-center items-center gap-6 rounded-lg border-thin border-default bg-surface-raised p-3 sm:grid-cols-3 lg:col-span-2">
						<div>
							<p className="mt-2 font-medium text-primary">
								{`${startDate.day} ${startDate.month} ${startDate.year}, ${startDate.hour}:${startDate.minute}`}
								{" - "}
								{`${endDate.day} ${endDate.month} ${endDate.year}, ${endDate.hour}:${endDate.minute}`}
							</p>
						</div>

						<div>
							<p className="text-sm text-secondary">{t("EventDetails.location")}</p>
							<p className="mt-2 font-medium text-primary">
								{event.event_location ?? t("EventDetails.locationNotProvided")}
							</p>
						</div>

						<div>
							<p className="text-sm text-secondary">{t("EventDetails.price")}</p>
							<p className="mt-2 font-medium text-primary">
								{Number(event.price) === 0 ? (
									<Chip color="success" variant="secondary" size="sm">
										{t("EventDetails.free")}
									</Chip>
								) : (
									formatPrice(event.price, language)
								)}
							</p>
						</div>
					</div>

					<div className="flex gap-2 h-full flex-col items-center justify-center rounded-lg border-thin border-default bg-surface-raised p-8 text-center lg:col-start-3 lg:row-start-1 lg:row-span-2">
						<p className="text-xs font-semibold uppercase tracking-widest text-secondary">
							{t("EventDetails.organizer")}
						</p>

						<Avatar
							name={event.users.display_name}
							src={event.users.avatar_url ?? undefined}
							size="xl"
							variant="secondary"
						/>

						<p className="mt-5 text-lg font-semibold text-primary">
							{event.users.display_name}
						</p>

						<p className="mt-1 w-full truncate text-sm text-secondary">
							{event.users.email}
						</p>

						<div className="my-6 border-t-thin border-default w-full" />

						<a
							href={`mailto:${event.users.email}`}
							className="w-full rounded-lg border-thin border-default px-4 py-2.5 text-center text-sm font-medium text-primary transition hover:opacity-70"
						>
							{t("EventDetails.contactOrganizer")}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};
export default EventDetails;
