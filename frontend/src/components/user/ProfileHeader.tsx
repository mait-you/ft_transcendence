import { useState } from "react";
import { AlertDialog, Form, Input, toast } from "@heroui/react";
import { useObjectUrl } from "@reactuses/core";
import { useTranslation } from "react-i18next";
import { LuImageUp, LuCheck, LuSquarePen, LuTrash2, LuX } from "react-icons/lu";

import { Avatar, Button, Chip, ProgressBar } from "@/components/ui";
import type { ProfileField } from "@/pages/user/Profile";
import type { MeUser } from "@/types";
import { MAX_IMAGE_SIZE_MB, validateImageFile } from "@/validations/fileValidation";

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
}: ProfileHeaderProps) => {
	const { t, i18n } = useTranslation();
	const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
	const [selectedAvatar, setSelectedAvatar] = useState<File | null>(null);

	const activeAvatar = editingField === "avatar" ? selectedAvatar : null;

	if (selectedAvatar && !activeAvatar) {
		setSelectedAvatar(null);
	}

	const previewUrl = useObjectUrl(activeAvatar ?? undefined);
	const avatarSrc = activeAvatar ? (previewUrl ?? user.avatar_path) : user.avatar_path;

	const handleEdit = () => {
		clearError();
		setSelectedAvatar(null);
		setEditingField("avatar");
	};

	const openPicker = () => {
		const input = document.getElementById("avatar-file");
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

	const handleSelect = (file: File | undefined) => {
		if (!file) {
			return;
		}

		const validationMessage = getImageValidationMessage(file);
		if (validationMessage) {
			const input = document.getElementById("avatar-file");
			if (input instanceof HTMLInputElement) {
				input.value = "";
			}
			setError(validationMessage);
			return;
		}

		clearError();
		setSelectedAvatar(file);
		setEditingField("avatar");
	};

	const handleCancel = () => {
		if (selectedAvatar) {
			const input = document.getElementById("avatar-file");
			if (input instanceof HTMLInputElement) {
				input.value = "";
			}
		}

		clearError();
		setSelectedAvatar(null);
		setEditingField(null);
	};

	const handleSave = async () => {
		if (!activeAvatar || isSaving) {
			return;
		}

		const validationMessage = getImageValidationMessage(activeAvatar);
		if (validationMessage) {
			setError(validationMessage);
			return;
		}

		const saved = await saveAvatar(activeAvatar);

		if (saved) {
			toast.success(i18n.t("ProfileHeader.imageUploadSuccess"));
			handleCancel();
		}
	};

	const handleRemove = async () => {
		if (!isRemoveDialogOpen || isSaving) {
			return;
		}
		const removed = await removeAvatar();
		setIsRemoveDialogOpen(false);
		if (removed) {
			toast.success(i18n.t("ProfileHeader.imageRemoveSuccess"));
			setEditingField(null);
		}
	};

	const avatarEditButtons = () => {
		const savedUrl = user.avatar_path;

		if (activeAvatar) {
			return (
				<div className="flex shrink-0 gap-1">
					<Button
						variant="primary"
						size="sm"
						isIconOnly
						radius="full"
						type="submit"
						isDisabled={isSaving}
						className="size-8"
					>
						<LuCheck className="size-4" />
					</Button>

					<Button
						variant="tertiary"
						size="sm"
						isIconOnly
						radius="full"
						type="button"
						isDisabled={isSaving}
						className="size-8 text-icon-danger"
						onClick={handleCancel}
					>
						<LuX className="size-4" />
					</Button>
				</div>
			);
		}

		if (savedUrl && editingField !== "avatar") {
			return (
				<Button
					variant="secondary"
					size="sm"
					isIconOnly
					radius="full"
					type="button"
					isDisabled={isSaving}
					className="size-8"
					onClick={handleEdit}
				>
					<LuSquarePen className="size-4" />
				</Button>
			);
		}

		return (
			<div className="flex shrink-0 gap-1">
				<Button
					variant="secondary"
					size="sm"
					isIconOnly
					radius="full"
					type="button"
					isDisabled={isSaving}
					className="size-8"
					onClick={openPicker}
				>
					<LuImageUp className="size-4" />
				</Button>

				{savedUrl && (
					<AlertDialog
						isOpen={isRemoveDialogOpen}
						onOpenChange={(isOpen) => {
							if (!isSaving) {
								setIsRemoveDialogOpen(isOpen);
							}
						}}
					>
						<Button
							variant="danger-soft"
							size="sm"
							isIconOnly
							radius="full"
							type="button"
							isDisabled={isSaving}
							className="size-8"
						>
							<LuTrash2 className="size-4" />
						</Button>
						<AlertDialog.Backdrop isKeyboardDismissDisabled={isSaving}>
							<AlertDialog.Container size="sm" placement="center">
								<AlertDialog.Dialog className="rounded-xl border-thin border-default bg-surface-overlay p-6 shadow-raised">
									<AlertDialog.Header>
										<AlertDialog.Icon status="danger" />
										<AlertDialog.Heading className="font-display text-lg font-bold text-default">
											{t("ProfileHeader.removeAvatarTitle")}
										</AlertDialog.Heading>
									</AlertDialog.Header>
									<AlertDialog.Body>
										<p className="text-sm text-secondary">
											{t("ProfileHeader.removeAvatarDescription")}
										</p>
									</AlertDialog.Body>
									<AlertDialog.Footer className="flex justify-end gap-3">
										<Button
											variant="secondary"
											size="sm"
											isDisabled={isSaving}
											onPress={() => setIsRemoveDialogOpen(false)}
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
		<header className="flex flex-col overflow-hidden rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6">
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
					onChange={(event) => handleSelect(event.currentTarget.files?.[0])}
				/>

				<div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-6 sm:text-start">
					<div className="relative inline-flex shrink-0">
						<Avatar
							variant="tertiary"
							name={user.id}
							alt={user.display_name}
							src={avatarSrc ?? undefined}
							className="size-20"
							animate="hover"
							outline={Boolean(avatarSrc)}
						/>

						<div className="absolute inset-e-0 bottom-0 flex h-8 min-w-8 translate-x-1/4 translate-y-1/4 items-center justify-center rounded-full rtl:-translate-x-1/4">
							{avatarEditButtons()}
						</div>
					</div>

					<div className="flex w-full min-w-0 flex-col items-center gap-2 sm:flex-1 sm:items-start">
						<div className="flex w-full min-w-0 flex-col gap-1">
							<h1 className="min-w-0 truncate font-display text-2xl font-bold tracking-tight text-default sm:text-3xl">
								<span>{user.display_name}</span>
							</h1>

							<div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
								<Chip variant="soft" size="sm">
									{user.user_role}
								</Chip>
							</div>
						</div>
					</div>
				</div>
			</Form>

			<ProgressBar
				value={uploadProgress}
				label={t("ProfileHeader.uploading")}
				className="pt-3"
			/>
		</header>
	);
};

export default ProfileHeader;
