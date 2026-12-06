import { useEffect, useRef, useState } from "react";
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
	const [liveMessage, setLiveMessage] = useState("");
	const [savingAbout, setSavingAbout] = useState(false);
	const editButtons = useRef<Partial<Record<AboutField, HTMLButtonElement | null>>>({});
	const editingRef = useRef(editingField);
	const sessionRef = useRef(0);

	useEffect(() => {
		editingRef.current = editingField;
	}, [editingField]);

	useEffect(() => {
		if (!liveMessage) {
			return;
		}
		const timeout = setTimeout(() => setLiveMessage(""), 3000);
		return () => clearTimeout(timeout);
	}, [liveMessage]);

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
		sessionRef.current += 1;
		setLiveMessage("");
		clearError();
		setFieldError(null);
		setEditingField(field);
		setDraft(currentValue ?? "");
	};

	const closeAndRefocus = (field: AboutField | null) => {
		sessionRef.current += 1;
		setEditingField(null);
		setDraft("");
		setFieldError(null);
		clearError();
		if (field) {
			requestAnimationFrame(() => editButtons.current[field]?.focus());
		}
	};

	const handleCancel = () => {
		closeAndRefocus(isEditingAbout ? (editingField as AboutField) : null);
	};

	const handleSave = async () => {
		if (!isEditingAbout || isSaving) {
			return;
		}

		const field = editingField as AboutField;
		const session = sessionRef.current;
		const parsed = getProfileSchema(t).safeParse({ [field]: draft });
		if (!parsed.success) {
			setFieldError(parsed.error.issues[0]?.message ?? null);
			requestAnimationFrame(() => document.getElementById(field)?.focus());
			return;
		}

		setFieldError(null);
		setLiveMessage("");
		setSavingAbout(true);
		const saved = await saveProfile(parsed.data);
		setSavingAbout(false);
		if (saved && editingRef.current === field && sessionRef.current === session) {
			setLiveMessage(t("A11y.saved"));
			closeAndRefocus(field);
		} else if (!saved) {
			requestAnimationFrame(() => document.getElementById(field)?.focus());
		}
	};

	return (
		<section className="rounded-lg border-thin border-default bg-surface-raised p-4 shadow-raised sm:p-6 min-w-0 lg:flex-4">
			<h2 className="font-display text-xl font-semibold text-default">
				{t("ProfileAbout.about")}
			</h2>
			<p role="status" className="sr-only">
				{savingAbout ? t("A11y.saving") : liveMessage}
			</p>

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
								<Label
									htmlFor={editingField === field ? field : undefined}
									className="px-2 text-md font-semibold"
								>
									{label}
								</Label>

								{editingField === field ? (
									<>
										{field === "bio" ? (
											<TextArea
												id={field}
												aria-invalid={Boolean(fieldError)}
												aria-describedby={
													fieldError ? `${field}-error` : undefined
												}
												value={draft}
												onChange={(e) => setDraft(e.target.value)}
												placeholder={fallback}
												maxLength={maxLength}
												fullWidth
												autoFocus
												readOnly={isSaving}
												className={`${fieldText} h-7.75 min-h-7.75 max-h-35 scrollbar-hide`}
											/>
										) : (
											<Input
												id={field}
												aria-invalid={Boolean(fieldError)}
												aria-describedby={
													fieldError ? `${field}-error` : undefined
												}
												value={draft}
												onChange={(e) => setDraft(e.target.value)}
												placeholder={fallback}
												maxLength={maxLength}
												fullWidth
												autoFocus
												readOnly={isSaving}
												className={fieldText}
											/>
										)}
										{fieldError && (
											<p
												id={`${field}-error`}
												role="alert"
												className="mt-1 px-2 text-xs text-danger"
											>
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
										aria-label={t("A11y.save")}
									>
										<LuCheck
											className="size-4 text-icon-success"
											aria-hidden="true"
										/>
									</Button>

									<Button
										variant="ghost-soft"
										size="sm"
										isIconOnly
										radius="full"
										onClick={handleCancel}
										isDisabled={isSaving}
										aria-label={t("A11y.cancel")}
									>
										<LuX
											className="size-4 text-icon-danger"
											aria-hidden="true"
										/>
									</Button>
								</div>
							) : (
								<Button
									variant="ghost-soft"
									size="sm"
									isIconOnly
									radius="full"
									onClick={() => handleEdit(field, value)}
									isDisabled={isSaving}
									aria-label={t("A11y.editField", { field: label })}
									ref={(node) => {
										editButtons.current[field] = node;
									}}
								>
									<LuPencil className="size-4" aria-hidden="true" />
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
