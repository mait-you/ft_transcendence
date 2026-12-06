import { useState } from "react";
import { Input, Label, Separator, TextArea, Form } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCheck, LuPencil, LuX } from "react-icons/lu";

import { Button } from "@/components/ui";
import type { ProfileField } from "@/pages/user/Profile";
import type { MeUser } from "@/types";
import { getProfileSchema, type ProfileInput } from "@/validations/userValidation";

const fieldText =
	"p-2 text-sm font-normal text-secondary bg-transparent rounded-none shadow-none border-b-thin border-primary focus:outline-none focus:ring-0 focus:border-highlight";

type AboutField = Extract<ProfileField, "displayName" | "bio" | "location">;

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

	const isEditingAbout =
		editingField === "displayName" || editingField === "bio" || editingField === "location";

	if (!isEditingAbout && (draft || fieldError)) {
		setDraft("");
		setFieldError(null);
	}

	const profileFields = [
		{
			field: "displayName" as AboutField,
			label: t("ProfileAbout.displayName"),
			value: user.display_name,
			fallback: t("ProfileAbout.noDisplayName"),
			maxLength: 80,
		},
		{
			field: "bio" as AboutField,
			label: t("ProfileAbout.bio"),
			value: user.bio,
			fallback: t("ProfileAbout.noBio"),
			maxLength: 400,
		},
		{
			field: "location" as AboutField,
			label: t("ProfileAbout.location"),
			value: user.location,
			fallback: t("ProfileAbout.noLocation"),
			maxLength: 100,
		},
	];

	const handleEdit = (field: AboutField, currentValue: string | null) => {
		clearError();
		setFieldError(null);
		setEditingField(field);
		setDraft(currentValue ?? "");
	};

	const handleCancel = () => {
		clearError();
		setFieldError(null);
		setEditingField(null);
		setDraft("");
	};

	const handleSave = async () => {
		if (!isEditingAbout || isSaving) {
			return;
		}

		const parsed = getProfileSchema(t).safeParse({ [editingField]: draft });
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
		<section className="rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6 min-w-0 lg:flex-4">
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
				{profileFields.map(({ field, label, value, fallback, maxLength }, i) => (
					<div key={field}>
						{i > 0 && <Separator variant="secondary" className="mb-5" />}

						<div className="flex items-start justify-between gap-3">
							<div className="flex-1">
								<Label htmlFor={field} className="px-2 text-md font-semibold">
									{label}
								</Label>

								{editingField === field ? (
									<>
										{field === "bio" ? (
											<TextArea
												id={field}
												value={draft}
												onChange={(e) => setDraft(e.target.value)}
												placeholder={fallback}
												maxLength={maxLength}
												fullWidth
												autoFocus
												className={`${fieldText} h-7.75 min-h-7.75 max-h-35 scrollbar-hide`}
											/>
										) : (
											<Input
												id={field}
												value={draft}
												onChange={(e) => setDraft(e.target.value)}
												placeholder={fallback}
												maxLength={maxLength}
												fullWidth
												autoFocus
												className={fieldText}
											/>
										)}
										{fieldError && (
											<p className="mt-1 px-2 text-xs text-danger">
												{fieldError}
											</p>
										)}
									</>
								) : (
									<p className="p-2 text-sm font-normal text-secondary bg-transparent border-b-thin border-transparent wrap-anywhere">
										{value || fallback}
									</p>
								)}
							</div>

							{editingField === field ? (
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
									onClick={() => handleEdit(field, value)}
								>
									<LuPencil className="size-4" />
								</Button>
							)}
						</div>
					</div>
				))}
			</Form>
		</section>
	);
};

export default ProfileAbout;
