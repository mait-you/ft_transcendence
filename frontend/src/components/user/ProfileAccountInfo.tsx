import { useTranslation } from "react-i18next";

import { useLanguage } from "@/hooks";
import type { MeUser } from "@/types";
import { formatDate } from "@/utils/formatDate";

interface ProfileAccountInfoProps {
	user: MeUser;
}

export const ProfileAccountInfo = ({ user }: ProfileAccountInfoProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();

	const joined = formatDate(String(user.created_at), language);
	const memberSince = `${joined.day} ${joined.month} ${joined.year}`;

	return (
		<section className="w-full min-w-0 rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6">
			<h2 className="mb-4 wrap-anywhere font-display text-xl font-semibold text-default">
				{t("ProfileAccountInfo.accountInfo")}
			</h2>

			<dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
				<div className="flex min-w-0 flex-col gap-1.5 rounded-lg bg-surface p-4">
					<dt className="text-sm text-secondary">{t("ProfileAccountInfo.email")}</dt>
					<dd className="wrap-anywhere font-medium text-default">
						<bdi dir="ltr">{user.email}</bdi>
					</dd>
				</div>

				<div className="flex min-w-0 flex-col gap-1.5 rounded-lg bg-surface p-4">
					<dt className="text-sm text-secondary">
						{t("ProfileAccountInfo.memberSince")}
					</dt>
					<dd className="wrap-anywhere font-medium text-default">{memberSince}</dd>
				</div>
			</dl>
		</section>
	);
};
