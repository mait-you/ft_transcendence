import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Alert } from "@/components/ui";
import { ProfileAbout } from "@/components/user/ProfileAbout";
import { ProfileHeader } from "@/components/user/ProfileHeader";
import { ProfileAccountInfo } from "@/components/user/ProfileAccountInfo";
import { useProfile } from "@/hooks";

export type ProfileField = "displayName" | "bio" | "location" | "avatar" | "banner";

export const Profile = () => {
	const { t } = useTranslation();
	const [editingField, setEditingField] = useState<ProfileField | null>(null);
	const {
		user,
		isSaving,
		uploadProgress,
		error,
		setError,
		clearError,
		saveProfile,
		saveAvatar,
		removeAvatar,
		saveBanner,
		removeBanner,
	} = useProfile();

	if (!user) {
		return null;
	}

	return (
		<div className="max-w-page mx-auto flex w-full flex-col gap-4 sm:gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
			{error && (
				<Alert variant="danger" title={t("Profile.errorTitle")} onClose={clearError}>
					{error}
				</Alert>
			)}

			<ProfileHeader
				user={user}
				editingField={editingField}
				setEditingField={setEditingField}
				isSaving={isSaving}
				uploadProgress={uploadProgress}
				setError={setError}
				clearError={clearError}
				saveAvatar={saveAvatar}
				removeAvatar={removeAvatar}
				saveBanner={saveBanner}
				removeBanner={removeBanner}
			/>

			<ProfileAbout
				user={user}
				editingField={editingField}
				setEditingField={setEditingField}
				isSaving={isSaving}
				clearError={clearError}
				saveProfile={saveProfile}
			/>
			<ProfileAccountInfo user={user} />
		</div>
	);
};

export default Profile;
