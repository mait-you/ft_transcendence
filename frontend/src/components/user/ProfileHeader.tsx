import { useEffect, useState } from "react";
import { Badge, Description, Form, Input } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCamera, LuCheck, LuTrash2, LuX } from "react-icons/lu";

import { Avatar, Button, Chip } from "@/components/ui";
import { useLanguage } from "@/hooks";
import type { ProfileField } from "@/pages/user/Profile";
import type { MeUser } from "@/types";

type ImageField = Extract<ProfileField, "avatar" | "banner">;

interface ProfileHeaderProps {
	user: MeUser;
	editingField: ProfileField | null;
	setEditingField: (field: ProfileField | null) => void;
	isSaving: boolean;
	clearError: () => void;
	saveAvatar: (file: File) => Promise<boolean>;
	removeAvatar: () => Promise<boolean>;
	saveBanner: (file: File) => Promise<boolean>;
	removeBanner: () => Promise<boolean>;
}

export const ProfileHeader = ({
	user,
	editingField,
	setEditingField,
	isSaving,
	clearError,
	saveAvatar,
	removeAvatar,
	saveBanner,
	removeBanner,
}: ProfileHeaderProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);

	const isEditingImage = editingField === "avatar" || editingField === "banner";

	if (!isEditingImage && previewUrl) {
		setPreviewUrl(null);
	}

	const avatarSrc = editingField === "avatar" ? previewUrl : user.avatar_url;
	const bannerSrc = editingField === "banner" ? previewUrl : user.banner_url;

	useEffect(() => {
		if (!previewUrl) return;

		return () => URL.revokeObjectURL(previewUrl);
	}, [previewUrl]);

	const openPicker = (field: ImageField) => {
		const input = document.getElementById(`${field}-file`);
		if (!(input instanceof HTMLInputElement)) return;

		input.value = "";
		input.click();
	};

	const handleSelect = (field: ImageField, file: File | undefined) => {
		if (!file) return;

		clearError();
		setPreviewUrl(URL.createObjectURL(file));
		setEditingField(field);
	};

	const handleCancel = () => {
		clearError();
		setPreviewUrl(null);
		setEditingField(null);
	};

	const handleSave = async (form: HTMLFormElement) => {
		if (!isEditingImage || isSaving) return;

		const file = new FormData(form).get(editingField);
		if (!(file instanceof File) || file.size === 0) return;

		const save = editingField === "avatar" ? saveAvatar : saveBanner;
		const saved = await save(file);

		if (saved) {
			setPreviewUrl(null);
			setEditingField(null);
		}
	};

	const editButtons = (
		<div className="flex shrink-0 gap-1">
			<Button
				variant="ghost-soft"
				size="sm"
				isIconOnly
				radius="full"
				type="submit"
				aria-label="Save image"
				isDisabled={isSaving}
			>
				<LuCheck className="text-icon-success" />
			</Button>

			<Button
				variant="ghost-soft"
				size="sm"
				isIconOnly
				radius="full"
				type="button"
				aria-label="Cancel image edit"
				isDisabled={isSaving}
				onClick={handleCancel}
			>
				<LuX className="text-icon-danger" />
			</Button>
		</div>
	);

	return (
		<header className="flex flex-col overflow-hidden rounded-xl border-thin border-default bg-surface-raised shadow-raised">
			<Form
				onSubmit={(event) => {
					event.preventDefault();
					void handleSave(event.currentTarget);
				}}
			>
				<Input
					id="avatar-file"
					name="avatar"
					type="file"
					accept="image/jpeg,image/png,image/webp"
					className="hidden"
					onChange={(event) => handleSelect("avatar", event.currentTarget.files?.[0])}
				/>

				<Input
					id="banner-file"
					name="banner"
					type="file"
					accept="image/jpeg,image/png,image/webp"
					className="hidden"
					onChange={(event) => handleSelect("banner", event.currentTarget.files?.[0])}
				/>

				<div className="relative h-32 bg-primary sm:h-40">
					{bannerSrc && <img src={bannerSrc} alt="" className="size-full object-cover" />}

					<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-transparent to-transparent" />

					<div className="absolute inset-e-3 top-3">
						{editingField === "banner" ? (
							editButtons
						) : (
							<div className="flex shrink-0 gap-1">
								<Button
									variant="secondary"
									size="sm"
									isIconOnly
									radius="full"
									type="button"
									aria-label="Edit banner"
									isDisabled={isSaving}
									onClick={() => openPicker("banner")}
								>
									<LuCamera />
								</Button>

								{user.banner_url && !editingField && (
									<Button
										variant="danger-soft"
										size="sm"
										isIconOnly
										radius="full"
										type="button"
										aria-label={t("Profile.removeBanner")}
										isDisabled={isSaving}
										onClick={() => void removeBanner()}
									>
										<LuTrash2 />
									</Button>
								)}
							</div>
						)}
					</div>
				</div>

				<div className="relative -mt-10 flex items-center gap-4 px-4 sm:gap-6 sm:px-6">
					<Badge.Anchor>
						<Avatar
							name={user.username || user.id}
							alt={user.display_name}
							src={avatarSrc ?? undefined}
							className="size-20"
							animate="hover"
							outline
						/>

						<Badge
							placement={language === "ar" ? "bottom-left" : "bottom-right"}
							className="h-8 min-w-8 rounded-full p-0"
						>
							{editingField === "avatar" ? (
								editButtons
							) : (
								<div className="flex shrink-0 gap-1">
									<Button
										variant="secondary"
										size="sm"
										isIconOnly
										radius="full"
										type="button"
										aria-label="Edit avatar"
										isDisabled={isSaving}
										className="size-8"
										onClick={() => openPicker("avatar")}
									>
										<LuCamera />
									</Button>

									{user.avatar_url && !editingField && (
										<Button
											variant="danger-soft"
											size="sm"
											isIconOnly
											radius="full"
											type="button"
											aria-label={t("Profile.removeAvatar")}
											isDisabled={isSaving}
											className="size-8"
											onClick={() => void removeAvatar()}
										>
											<LuTrash2 />
										</Button>
									)}
								</div>
							)}
						</Badge>
					</Badge.Anchor>

					<div className="flex items-center justify-stretch gap-x-3 gap-y-1">
						<div className="flex flex-col gap-1">
							<h1 className="max-w-content truncate text-2xl font-bold">
								{user.display_name}
							</h1>

							<div className="flex items-center justify-start gap-x-2">
								{user.username && <Description>@{user.username}</Description>}
								<Chip variant="soft" size="sm">
									{user.user_role}
								</Chip>
							</div>
						</div>

						{user.location && (
							<Description className="wrap-anywhere">{user.location}</Description>
						)}
					</div>
				</div>
			</Form>

			<Description className="p-5 ps-10">{user.bio}</Description>
		</header>
	);
};

export default ProfileHeader;
