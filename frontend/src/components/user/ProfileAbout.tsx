import { useState } from "react";
import { Input, Label, Separator, TextArea, Form } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCheck, LuPencil, LuX } from "react-icons/lu";

import { Alert, Button } from "@/components/ui";
import type { MeUser } from "@/types";
import { getProfileSchema, type ProfileInput } from "@/validations/userValidation";

const fieldText =
	"p-2 text-sm font-normal text-secondary bg-transparent rounded-none shadow-none border-b border-primary focus:outline-none focus:ring-0 focus:border-highlight";

type ProfileField = "bio" | "location" | "displayName";

interface ProfileAboutProps {
	user: MeUser;
	isSaving: boolean;
	error: string | null;
	clearError: () => void;
	saveProfile: (data: ProfileInput) => Promise<boolean>;
}

export const ProfileAbout = ({
	user,
	isSaving,
	error,
	clearError,
	saveProfile,
}: ProfileAboutProps) => {
	const { t } = useTranslation();
	const [editingField, setEditingField] = useState<ProfileField | null>(null);
	const [draft, setDraft] = useState("");
	const [fieldError, setFieldError] = useState<string | null>(null);

	const profileFields = [
		{
			field: "displayName" as ProfileField,
			label: t("Profile.displayName"),
			value: user.display_name,
			fallback: t("Profile.noDisplayName"),
			maxLength: 80,
		},
		{
			field: "bio" as ProfileField,
			label: t("Profile.bio"),
			value: user.bio,
			fallback: t("Profile.noBio"),
			maxLength: 400,
		},
		{
			field: "location" as ProfileField,
			label: t("Profile.location"),
			value: user.location,
			fallback: t("Profile.noLocation"),
			maxLength: 100,
		},
	];

	const handleEdit = (field: ProfileField, currentValue: string | null) => {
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
		if (!editingField || isSaving) {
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
		<section className="rounded-xl border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6 lg:flex-4">
			<h2 className="text-xl font-semibold">{t("Profile.about")}</h2>

			{error && (
				<Alert
					variant="danger"
					title={t("Profile.errorTitle")}
					onClose={clearError}
					className="mt-4"
				>
					{error}
				</Alert>
			)}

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
									<p className="p-2 text-sm font-normal text-secondary bg-transparent border-b border-transparent wrap-anywhere">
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
										<LuCheck className="text-icon-success" />
									</Button>

									<Button
										variant="ghost-soft"
										size="sm"
										isIconOnly
										radius="full"
										onClick={handleCancel}
									>
										<LuX className="text-icon-danger" />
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
									<LuPencil />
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
