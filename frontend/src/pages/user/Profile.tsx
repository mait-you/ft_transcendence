import { ProfileAbout } from "@/components/user/ProfileAbout";
import { ProfileHeader } from "@/components/user/ProfileHeader";
import { ProfileCommunity } from "@/components/user/ProfileCommunity";
import { useProfile } from "@/hooks";

export const Profile = () => {
	const {
		user,
		isSaving,
		headerError,
		aboutError,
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
		<div className="max-w-page mx-auto flex w-full flex-col gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-8 lg:px-8">
			<ProfileHeader
				user={user}
				isSaving={isSaving}
				error={headerError}
				clearError={clearError}
				saveAvatar={saveAvatar}
				removeAvatar={removeAvatar}
				saveBanner={saveBanner}
				removeBanner={removeBanner}
			/>

			<div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
				<ProfileAbout
					user={user}
					isSaving={isSaving}
					error={aboutError}
					clearError={clearError}
					saveProfile={saveProfile}
				/>
				<ProfileCommunity user={user} />
			</div>
		</div>
	);
};

export default Profile;
