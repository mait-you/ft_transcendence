import { Separator } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { useLanguage } from "@/hooks";
import type { MeUser } from "@/types";
import { formatDate } from "@/utils/formatDate";

interface ProfileCommunityProps {
	user: MeUser;
}

export const ProfileCommunity = ({ user }: ProfileCommunityProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();

	const joined = formatDate(String(user.created_at), language);
	const memberSince = `${joined.day} ${joined.month} ${joined.year}`;

	const communityStats = [
		{ label: t("ProfileCommunity.events"), value: 86 },
		{ label: t("ProfileCommunity.tickets"), value: 76 },
	];

	return (
		<div className="flex flex-col min-w-0 gap-4 sm:gap-6 rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6 lg:flex-2">
			<section>
				<h2 className="mb-4 wrap-anywhere font-display text-xl font-semibold text-default">
					{t("ProfileCommunity.community")}
				</h2>

				<dl className="flex gap-2 rounded-lg bg-surface p-3 text-center">
					{communityStats.map(({ label, value }) => (
						<div key={label} className="flex min-w-0 flex-1 flex-col-reverse">
							<dt className="wrap-anywhere text-xs font-semibold text-highlight">
								{label}
							</dt>
							<dd className="font-display text-lg font-bold tabular-nums text-default">
								{value}
							</dd>
						</div>
					))}
				</dl>
			</section>

			<Separator variant="secondary" />

			<section>
				<h2 className="mb-4 wrap-anywhere font-display text-xl font-semibold text-default">
					{t("ProfileCommunity.accountInfo")}
				</h2>

				<dl className="flex flex-col gap-3 text-sm">
					<div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
						<dt className="shrink-0">{t("ProfileCommunity.email")}</dt>
						<dd className="min-w-0 wrap-anywhere text-secondary sm:text-end">
							<bdi dir="ltr">{user.email}</bdi>
						</dd>
					</div>

					<div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
						<dt className="shrink-0">{t("ProfileCommunity.memberSince")}</dt>
						<dd className="min-w-0 wrap-anywhere text-secondary sm:text-end">
							{memberSince}
						</dd>
					</div>
				</dl>
			</section>
		</div>
	);
};

export default ProfileCommunity;
