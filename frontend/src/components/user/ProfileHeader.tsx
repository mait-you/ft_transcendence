import { useState } from "react";
import { AlertDialog, Description, Form, Input, toast } from "@heroui/react";
import { useObjectUrl } from "@reactuses/core";
import { useTranslation } from "react-i18next";
import { LuImageUp, LuCheck, LuSquarePen, LuTrash2, LuX } from "react-icons/lu";

import { Avatar, Button, Chip, ProgressBar } from "@/components/ui";
import type { ProfileField } from "@/pages/user/Profile";
import type { MeUser } from "@/types";
import { MAX_IMAGE_SIZE_MB, validateImageFile } from "@/validations/fileValidation";

type ImageField = Extract<ProfileField, "avatar" | "banner">;

interface ProfileHeaderProps {
	user: MeUser;
	editingField: ProfileField | null;
	setEditingField: (field: ProfileField | null) => void;
	isSaving: boolean;
	uploadProgress: number | null;
	setError: (message: string | null) => void;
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
	uploadProgress,
	setError,
	clearError,
	saveAvatar,
	removeAvatar,
	saveBanner,
	removeBanner,
}: ProfileHeaderProps) => {
	const { t, i18n } = useTranslation();
	const [imageToRemove, setImageToRemove] = useState<ImageField | null>(null);
	const [selectedImage, setSelectedImage] = useState<{ field: ImageField; file: File } | null>(
		null,
	);

	const activeImage =
		selectedImage && selectedImage.field === editingField ? selectedImage : null;

	if (selectedImage && !activeImage) {
		setSelectedImage(null);
	}

	const previewUrl = useObjectUrl(activeImage?.file ?? undefined);
	const avatarSrc =
		activeImage?.field === "avatar" ? (previewUrl ?? user.avatar_path) : user.avatar_path;
	const bannerSrc =
		activeImage?.field === "banner" ? (previewUrl ?? user.banner_path) : user.banner_path;

	const handleEdit = (field: ImageField) => {
		clearError();
		setSelectedImage(null);
		setEditingField(field);
	};

	const openPicker = (field: ImageField) => {
		const input = document.getElementById(`${field}-file`);
		if (!(input instanceof HTMLInputElement)) {
			return;
		}

		input.value = "";
		input.click();
	};

	const getImageValidationMessage = (file: File) => {
		const validationError = validateImageFile(file);
		if (!validationError) {
			return null;
		}
		const messageByError = {
			empty: t("ProfileHeader.imageEmpty"),
			type: t("ProfileHeader.imageInvalidType"),
			size: t("ProfileHeader.imageTooLarge", { maxSize: MAX_IMAGE_SIZE_MB }),
		};
		return messageByError[validationError];
	};

	const handleSelect = (field: ImageField, file: File | undefined) => {
		if (!file) {
			return;
		}

		const validationMessage = getImageValidationMessage(file);
		if (validationMessage) {
			const input = document.getElementById(`${field}-file`);
			if (input instanceof HTMLInputElement) {
				input.value = "";
			}
			setError(validationMessage);
			return;
		}

		clearError();
		setSelectedImage({ field, file });
		setEditingField(field);
	};

	const handleCancel = () => {
		if (selectedImage) {
			const input = document.getElementById(`${selectedImage.field}-file`);
			if (input instanceof HTMLInputElement) {
				input.value = "";
			}
		}

		clearError();
		setSelectedImage(null);
		setEditingField(null);
	};

	const handleSave = async () => {
		if (!activeImage || isSaving) {
			return;
		}

		const validationMessage = getImageValidationMessage(activeImage.file);
		if (validationMessage) {
			setError(validationMessage);
			return;
		}

		const save = activeImage.field === "avatar" ? saveAvatar : saveBanner;
		const saved = await save(activeImage.file);

		if (saved) {
			toast.success(i18n.t("ProfileHeader.imageUploadSuccess"));
			handleCancel();
		}
	};

	const handleRemove = async () => {
		const remove = imageToRemove === "avatar" ? removeAvatar : removeBanner;
		if (!imageToRemove || isSaving) {
			return;
		}
		const removed = await remove();
		setImageToRemove(null);
		if (removed) {
			toast.success(i18n.t("ProfileHeader.imageRemoveSuccess"));
			setEditingField(null);
		}
	};

	const editButtons = (field: ImageField) => {
		const isAvatar = field === "avatar";
		const savedUrl = isAvatar ? user.avatar_path : user.banner_path;
		const size = isAvatar ? "sm" : "md";
		const buttonClassName = isAvatar ? "size-8" : undefined;

		if (activeImage?.field === field) {
			return (
				<div className="flex shrink-0 gap-1">
					<Button
						variant="primary"
						size={size}
						isIconOnly
						radius="full"
						type="submit"
						isDisabled={isSaving}
						className={buttonClassName}
					>
						<LuCheck className="size-4" />
					</Button>

					<Button
						variant="tertiary"
						size={size}
						isIconOnly
						radius="full"
						type="button"
						isDisabled={isSaving}
						className={`${buttonClassName} text-icon-danger`}
						onClick={handleCancel}
					>
						<LuX className="size-4" />
					</Button>
				</div>
			);
		}

		if (savedUrl && editingField !== field) {
			return (
				<Button
					variant="secondary"
					size={size}
					isIconOnly
					radius="full"
					type="button"
					isDisabled={isSaving}
					className={buttonClassName}
					onClick={() => handleEdit(field)}
				>
					<LuSquarePen className="size-4" />
				</Button>
			);
		}

		return (
			<div className="flex shrink-0 gap-1">
				<Button
					variant="secondary"
					size={size}
					isIconOnly
					radius="full"
					type="button"
					isDisabled={isSaving}
					className={buttonClassName}
					onClick={() => openPicker(field)}
				>
					<LuImageUp className="size-4" />
				</Button>

				{savedUrl && (
					<AlertDialog
						isOpen={imageToRemove === field}
						onOpenChange={(isOpen) => {
							if (!isSaving) {
								setImageToRemove(isOpen ? field : null);
							}
						}}
					>
						<Button
							variant="danger-soft"
							size={size}
							isIconOnly
							radius="full"
							type="button"
							isDisabled={isSaving}
							className={buttonClassName}
						>
							<LuTrash2 className="size-4" />
						</Button>
						<AlertDialog.Backdrop isKeyboardDismissDisabled={isSaving}>
							<AlertDialog.Container size="sm" placement="center">
								<AlertDialog.Dialog className="rounded-xl border-thin border-default bg-surface-overlay p-6 shadow-raised">
									<AlertDialog.Header>
										<AlertDialog.Icon status="danger" />
										<AlertDialog.Heading className="font-display text-lg font-bold text-default">
											{t(
												isAvatar
													? "ProfileHeader.removeAvatarTitle"
													: "ProfileHeader.removeBannerTitle",
											)}
										</AlertDialog.Heading>
									</AlertDialog.Header>
									<AlertDialog.Body>
										<p className="text-sm text-secondary">
											{t(
												isAvatar
													? "ProfileHeader.removeAvatarDescription"
													: "ProfileHeader.removeBannerDescription",
											)}
										</p>
									</AlertDialog.Body>
									<AlertDialog.Footer className="flex justify-end gap-3">
										<Button
											variant="secondary"
											size="sm"
											isDisabled={isSaving}
											onPress={() => setImageToRemove(null)}
										>
											{t("ProfileHeader.cancelRemoval")}
										</Button>
										<Button
											variant="danger"
											size="sm"
											isPending={isSaving}
											onPress={() => void handleRemove()}
										>
											{t("ProfileHeader.confirmRemoval")}
										</Button>
									</AlertDialog.Footer>
								</AlertDialog.Dialog>
							</AlertDialog.Container>
						</AlertDialog.Backdrop>
					</AlertDialog>
				)}
			</div>
		);
	};

	return (
		<header className="flex flex-col overflow-hidden rounded-lg border-thin border-default bg-surface-raised shadow-raised">
			<Form
				onSubmit={(event) => {
					event.preventDefault();
					void handleSave();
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

					<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-transparent via-90% to-transparent" />

					<div className="absolute inset-e-3 top-3">{editButtons("banner")}</div>
				</div>

				<div className="relative -mt-10 flex flex-col items-center gap-4 px-4 text-center sm:flex-row sm:gap-6 sm:px-6 sm:text-start">
					<div className="relative inline-flex shrink-0">
						<Avatar
							variant="tertiary"
							name={user.username || user.id}
							alt={user.display_name}
							src={avatarSrc ?? undefined}
							className="size-20"
							animate="hover"
							outline={Boolean(avatarSrc)}
						/>

						<div className="absolute end-0 bottom-0 flex h-8 min-w-8 translate-x-1/4 translate-y-1/4 items-center justify-center rounded-full rtl:-translate-x-1/4">
							{editButtons("avatar")}
						</div>
					</div>

					<div className="flex min-w-0 flex-col items-center gap-2 sm:items-start">
						<div className="flex min-w-0 flex-col gap-1">
							<h1 className="max-w-content wrap-anywhere font-display text-2xl font-bold tracking-tight text-default sm:text-3xl">
								<bdi>{user.display_name}</bdi>
							</h1>

							<div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
								{user.username && (
									<Description className="wrap-anywhere">
										<bdi dir="ltr">@{user.username}</bdi>
									</Description>
								)}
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

			<ProgressBar
				value={uploadProgress}
				label={t("ProfileHeader.uploading")}
				className="px-4 pt-3 sm:px-6"
			/>

			<Description className="wrap-anywhere p-4 text-center text-sm text-secondary sm:p-6 sm:text-start">
				{user.bio}
			</Description>
		</header>
	);
};

export default ProfileHeader;
