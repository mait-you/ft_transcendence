import { Spinner } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { Alert } from "@/components/ui";
import { ProfileHeader } from "@/components/user/ProfileHeader";
import { usePublicProfile } from "@/hooks";
import { NotFound } from "@/pages/errors/NotFound";

export const PublicProfile = () => {
	const { t } = useTranslation();
	const { id } = useParams<{ id: string }>();
	const { user, loading, notFound, hasError, errorMessage } = usePublicProfile(id);

	if (!id) {
		return <NotFound />;
	}

	if (loading) {
		return (
			<div className="flex flex-1 items-center justify-center py-16">
				<Spinner size="xl" />
			</div>
		);
	}

	if (notFound) {
		return <NotFound />;
	}

	return (
		<div className="max-w-page mx-auto flex w-full flex-col gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-8 lg:px-8">
			{hasError || !user ? (
				<Alert variant="danger" title={t("Profile.loadErrorTitle")}>
					{errorMessage ?? t("Profile.loadError")}
				</Alert>
			) : (
				<ProfileHeader user={user} />
			)}
		</div>
	);
};

export default PublicProfile;
