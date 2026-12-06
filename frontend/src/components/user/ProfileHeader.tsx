import { useEffect, useRef, useState } from "react";
import { Description, Form, Input, toast } from "@heroui/react";
import { useObjectUrl } from "@reactuses/core";
import { useTranslation } from "react-i18next";
import { LuImageUp, LuCheck, LuSquarePen, LuTrash2, LuX } from "react-icons/lu";

import { Avatar, Button, Chip, ProgressBar } from "@/components/ui";
import type { ProfileField } from "@/pages/user/Profile";
import type { MeUser, PublicUser } from "@/types";
import { MAX_IMAGE_SIZE_MB, validateImageFile } from "@/validations/fileValidation";

type ImageField = Extract<ProfileField, "avatar" | "banner">;

type ProfileHeaderProps =
	| {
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
	| {
			user: PublicUser;
			editingField?: undefined;
			setEditingField?: undefined;
			isSaving?: undefined;
			uploadProgress?: undefined;
			setError?: undefined;
			clearError?: undefined;
			saveAvatar?: undefined;
			removeAvatar?: undefined;
			saveBanner?: undefined;
			removeBanner?: undefined;
	  };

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
	const [selectedImage, setSelectedImage] = useState<{ field: ImageField; file: File } | null>(
		null,
	);
	const editRefs = useRef<Partial<Record<ImageField, HTMLButtonElement | null>>>({});
	const editingRef = useRef(editingField);

	useEffect(() => {
		editingRef.current = editingField;
	}, [editingField]);
	const isEditable = Boolean(setEditingField);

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
		if (!clearError || !setEditingField) {
			return;
		}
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
		if (!file || !setError || !clearError || !setEditingField) {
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
		if (!clearError || !setEditingField) {
			return;
		}
		const field = selectedImage?.field ?? editingField;
		if (selectedImage) {
			const input = document.getElementById(`${selectedImage.field}-file`);
			if (input instanceof HTMLInputElement) {
				input.value = "";
			}
		}

		clearError();
		setSelectedImage(null);
		setEditingField(null);
		if (field === "avatar" || field === "banner") {
			requestAnimationFrame(() => editRefs.current[field]?.focus());
		}
	};

	const handleSave = async () => {
		if (
			!selectedImage ||
			selectedImage.field !== editingField ||
			isSaving ||
			!setError ||
			!saveAvatar ||
			!saveBanner
		) {
			return;
		}

		const validationMessage = getImageValidationMessage(selectedImage.file);
		if (validationMessage) {
			setError(validationMessage);
			return;
		}

		const field = selectedImage.field;
		const save = field === "avatar" ? saveAvatar : saveBanner;
		const saved = await save(selectedImage.file);

		if (saved) {
			toast.success(i18n.t("ProfileHeader.imageUploadSuccess"));
			if (editingRef.current === field) {
				handleCancel();
			} else {
				setSelectedImage(null);
			}
		}
	};

	const handleRemove = async (
		remove: (() => Promise<boolean>) | undefined,
		field: ImageField,
	) => {
		if (!remove || !setEditingField) {
			return;
		}
		const removed = await remove();
		if (removed) {
			toast.success(i18n.t("ProfileHeader.imageRemoveSuccess"));
			if (editingRef.current === field) {
				setEditingField(null);
				requestAnimationFrame(() => editRefs.current[field]?.focus());
			}
		}
	};

	const editButtons = (field: ImageField) => {
		if (!isEditable) {
			return null;
		}
		const isAvatar = field === "avatar";
		const savedUrl = isAvatar ? user.avatar_path : user.banner_path;
		const remove = isAvatar ? removeAvatar : removeBanner;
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
						aria-label={t("ProfileHeader.saveImage")}
						className={buttonClassName}
					>
						<LuCheck className="size-4" aria-hidden="true" />
					</Button>

					<Button
						variant="tertiary"
						size={size}
						isIconOnly
						radius="full"
						type="button"
						isDisabled={isSaving}
						aria-label={t("ProfileHeader.cancelImageEdit")}
						className={`${buttonClassName} text-icon-danger`}
						onClick={handleCancel}
					>
						<LuX className="size-4" aria-hidden="true" />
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
					aria-label={
						isAvatar ? t("ProfileHeader.editAvatar") : t("ProfileHeader.editBanner")
					}
					className={buttonClassName}
					ref={(node) => {
						editRefs.current[field] = node;
					}}
					onClick={() => handleEdit(field)}
				>
					<LuSquarePen className="size-4" aria-hidden="true" />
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
					aria-label={
						isAvatar ? t("ProfileHeader.chooseAvatar") : t("ProfileHeader.chooseBanner")
					}
					className={buttonClassName}
					ref={(node) => {
						editRefs.current[field] = node;
					}}
					onClick={() => openPicker(field)}
				>
					<LuImageUp className="size-4" aria-hidden="true" />
				</Button>

				{savedUrl && (
					<Button
						variant="danger-soft"
						size={size}
						isIconOnly
						radius="full"
						type="button"
						isDisabled={isSaving}
						className={buttonClassName}
						aria-label={
							isAvatar
								? t("ProfileHeader.removeAvatar")
								: t("ProfileHeader.removeBanner")
						}
						onClick={() => void handleRemove(remove, field)}
					>
						<LuTrash2 className="size-4" aria-hidden="true" />
					</Button>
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
				{isEditable && (
					<>
						<Input
							id="avatar-file"
							name="avatar"
							type="file"
							accept="image/jpeg,image/png,image/webp"
							className="hidden"
							onChange={(event) =>
								handleSelect("avatar", event.currentTarget.files?.[0])
							}
						/>

						<Input
							id="banner-file"
							name="banner"
							type="file"
							accept="image/jpeg,image/png,image/webp"
							className="hidden"
							onChange={(event) =>
								handleSelect("banner", event.currentTarget.files?.[0])
							}
						/>
					</>
				)}

				<div className="relative h-32 bg-primary sm:h-40">
					{bannerSrc && <img src={bannerSrc} alt="" className="size-full object-cover" />}

					<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-transparent via-90% to-transparent" />

					{isEditable && (
						<div className="absolute inset-e-3 top-3">{editButtons("banner")}</div>
					)}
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

						{isEditable && (
							<div className="absolute end-0 bottom-0 flex h-8 min-w-8 translate-x-1/4 translate-y-1/4 items-center justify-center rounded-full rtl:-translate-x-1/4">
								{editButtons("avatar")}
							</div>
						)}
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

						{"location" in user && user.location && (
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
