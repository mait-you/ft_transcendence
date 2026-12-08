import { useState } from "react";
import { Form, Input, Label } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCheck, LuPencil, LuX } from "react-icons/lu";

import { Button } from "@/components/ui";
import type { ProfileField } from "@/pages/user/Profile";
import type { MeUser } from "@/types";
import { getProfileSchema, type ProfileInput } from "@/validations/userValidation";

const fieldText =
	"p-2 text-sm font-normal text-secondary bg-transparent rounded-none shadow-none border-b-thin border-primary focus:outline-none focus:ring-0 focus:border-highlight";

interface ProfileAboutProps {
	user: MeUser;
	editingField: ProfileField | null;
	setEditingField: (field: ProfileField | null) => void;
	isSaving: boolean;
	clearError: () => void;
	saveProfile: (data: ProfileInput) => Promise<boolean>;
}

export const ProfileAbout = ({
	user,
	editingField,
	setEditingField,
	isSaving,
	clearError,
	saveProfile,
}: ProfileAboutProps) => {
	const { t } = useTranslation();
	const [draft, setDraft] = useState("");
	const [fieldError, setFieldError] = useState<string | null>(null);

	const isEditingDisplayName = editingField === "displayName";

	if (!isEditingDisplayName && (draft || fieldError)) {
		setDraft("");
		setFieldError(null);
	}

	const handleEdit = () => {
		clearError();
		setFieldError(null);
		setEditingField("displayName");
		setDraft(user.display_name ?? "");
	};

	const handleCancel = () => {
		clearError();
		setFieldError(null);
		setEditingField(null);
		setDraft("");
	};

	const handleSave = async () => {
		if (!isEditingDisplayName || isSaving) {
			return;
		}

		const parsed = getProfileSchema(t).safeParse({ displayName: draft });
		if (!parsed.success) {
			setFieldError(parsed.error.issues[0]?.message ?? null);
			return;
		}

		setFieldError(null);
		const saved = await saveProfile(parsed.data);
		if (saved) {
			setEditingField(null);
			setDraft("");
		}
	};

	return (
		<section className="min-w-0 rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6">
			<h2 className="font-display text-xl font-semibold text-default">
				{t("ProfileAbout.about")}
			</h2>

			<Form
				className="mt-4 flex flex-col gap-3"
				onSubmit={(e) => {
					e.preventDefault();
					void handleSave();
				}}
			>
				<div className="flex items-start justify-between gap-3">
					<div className="flex-1">
						<Label htmlFor="displayName" className="px-2 text-md font-semibold">
							{t("ProfileAbout.displayName")}
						</Label>

						{isEditingDisplayName ? (
							<>
								<Input
									id="displayName"
									value={draft}
									onChange={(e) => setDraft(e.target.value)}
									placeholder={t("ProfileAbout.noDisplayName")}
									maxLength={30}
									fullWidth
									autoFocus
									className={fieldText}
								/>
								{fieldError && (
									<p className="mt-1 px-2 text-xs text-danger">{fieldError}</p>
								)}
							</>
						) : (
							<p className="p-2 text-sm font-normal text-secondary bg-transparent border-b-thin border-transparent wrap-anywhere">
								{user.display_name || t("ProfileAbout.noDisplayName")}
							</p>
						)}
					</div>

					{isEditingDisplayName ? (
						<div className="flex shrink-0 gap-1">
							<Button
								variant="ghost-soft"
								size="sm"
								isIconOnly
								radius="full"
								isDisabled={isSaving}
								type="submit"
							>
								<LuCheck className="size-4 text-icon-success" />
							</Button>

							<Button
								variant="ghost-soft"
								size="sm"
								isIconOnly
								radius="full"
								onClick={handleCancel}
							>
								<LuX className="size-4 text-icon-danger" />
							</Button>
						</div>
					) : (
						<Button
							variant="ghost-soft"
							size="sm"
							isIconOnly
							radius="full"
							onClick={handleEdit}
						>
							<LuPencil className="size-4" />
						</Button>
					)}
				</div>
			</Form>
		</section>
	);
};

export default ProfileAbout;
