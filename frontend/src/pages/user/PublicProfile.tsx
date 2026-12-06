import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { ResultsState } from "@/components/ui";
import { ProfileHeader } from "@/components/user/ProfileHeader";
import { usePublicProfile } from "@/hooks";
import { NotFound } from "@/pages/errors/NotFound";

export const PublicProfile = () => {
	const { t } = useTranslation();
	const { id } = useParams<{ id: string }>();
	const { user, loading, notFound, error, refetch } = usePublicProfile(id);

	if (!id) {
		return <NotFound />;
	}

	return (
		<div className="max-w-page mx-auto flex w-full flex-col gap-4 sm:gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
			<ResultsState
				loading={loading}
				error={
					error && !notFound
						? { title: t("Profile.loadErrorTitle"), message: error }
						: null
				}
				isEmpty={!user}
				emptyMessage={t("Profile.notFound")}
				skeletonClassName="h-64 w-full max-w-none sm:h-72"
				onRetry={refetch}
			>
				{user && <ProfileHeader user={user} />}
			</ResultsState>
		</div>
	);
};

export default PublicProfile;
