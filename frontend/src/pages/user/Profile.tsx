import { useState } from "react";
import { Badge, Description, Input, Label, Separator, TextArea } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuCamera, LuCheck, LuPencil, LuX } from "react-icons/lu";

import { Alert, Avatar, Button, Chip } from "@/components/ui";
import { useLanguage, useProfile } from "@/hooks";
import { formatDate } from "@/utils/formatDate";

const panel = "rounded-xl border-thin border-default bg-surface-raised shadow-raised";
const fieldText =
	"p-2 text-sm font-normal text-secondary bg-transparent rounded-none shadow-none " +
	"border-b border-primary focus:outline-none focus:ring-0 focus:border-highlight";

type ProfileField = "bio" | "location" | "displayName";

export const Profile = () => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const { user, isSaving, error, saveProfile, clearError } = useProfile();
	const [editingField, setEditingField] = useState<ProfileField | null>(null);
	const [draft, setDraft] = useState("");

	if (!user) return null;

	const joined = formatDate(String(user.created_at), language);
	const memberSince = `${joined.day} ${joined.month} ${joined.year}`;

	const profileFields = [
		{
			field: "displayName" as ProfileField,
			label: t("Profile.displayName"),
			value: user.display_name,
			fallback: t("Profile.noDisplayName"),
		},
		{
			field: "bio" as ProfileField,
			label: t("Profile.bio"),
			value: user.bio,
			fallback: t("Profile.noBio"),
		},
		{
			field: "location" as ProfileField,
			label: t("Profile.location"),
			value: user.location,
			fallback: t("Profile.noLocation"),
		},
	];

	const communityStats = [
		{ label: t("Profile.friends"), value: 254 },
		{ label: t("Profile.events"), value: 86 },
		{ label: t("Profile.tickets"), value: 76 },
	];

	const handleEdit = (field: ProfileField, currentValue: string | null) => {
		clearError();
		setEditingField(field);
		setDraft(currentValue ?? "");
	};

	const handleCancel = () => {
		clearError();
		setEditingField(null);
		setDraft("");
	};

	const handleSave = async () => {
		if (!editingField || isSaving) return;

		const trimmed = draft.trim();

		const saved = await saveProfile({ [editingField]: trimmed });
		if (saved) {
			setEditingField(null);
			setDraft("");
		}
	};

	return (
		<div className="max-w-page mx-auto flex w-full flex-col gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-8 lg:px-8">
			<header className={`flex flex-col overflow-hidden ${panel}`}>
				<div className="relative h-32 bg-primary sm:h-40">
					{user.banner_url && (
						<img src={user.banner_url} alt="" className="size-full object-cover" />
					)}

					<div className="absolute inset-0 bg-linear-to-t from-surface-raised via-transparent to-transparent" />

					<Button
						variant="secondary"
						size="sm"
						isIconOnly
						radius="full"
						className="absolute inset-e-3 top-3"
					>
						<LuCamera />
					</Button>
				</div>

				<div className="relative -mt-10 flex items-center gap-4 px-4 sm:gap-6 sm:px-6 ">
					<Badge.Anchor>
						<Avatar
							name={user.username || undefined}
							src={user.avatar_url ?? undefined}
							className="size-20"
							animate="hover"
							outline
						/>

						<Badge
							placement={language === "ar" ? "bottom-left" : "bottom-right"}
							className="size-8 rounded-full p-0"
						>
							<Button
								variant="secondary"
								size="sm"
								isIconOnly
								radius="full"
								className="size-8"
							>
								<LuCamera />
							</Button>
						</Badge>
					</Badge.Anchor>

					<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
						<div className="flex flex-col">
							<h1 className="text-2xl font-bold">{user.display_name}</h1>
							{user.username && <Description>@{user.username}</Description>}
						</div>

						<Chip variant="soft" size="sm">
							{user.user_role}
						</Chip>
					</div>
				</div>
				<Description className="p-5 ps-10">{user.bio}</Description>
			</header>

			<div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
				<section className={`${panel} p-4 sm:p-6 lg:flex-4`}>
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

					<div className="mt-4 flex flex-col gap-3">
						{profileFields.map(({ field, label, value, fallback }, i) => (
							<div key={field}>
								{i > 0 && <Separator variant="secondary" className="mb-5" />}

								<div className="flex items-start justify-between gap-3">
									<div className="flex-1">
										<Label
											htmlFor={field}
											className="px-2 text-md font-semibold"
										>
											{label}
										</Label>

										{editingField === field ? (
											field === "bio" ? (
												<TextArea
													id={field}
													value={draft}
													onChange={(e) => setDraft(e.target.value)}
													placeholder={fallback}
													maxLength={500}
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
													maxLength={255}
													fullWidth
													autoFocus
													className={fieldText}
												/>
											)
										) : (
											<p className="p-2 text-sm font-normal text-secondary bg-transparent border-b border-transparent">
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
												onClick={() => void handleSave()}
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
					</div>
				</section>

				<div className={`${panel} flex flex-col justify-around gap-5 p-4 sm:p-6 lg:flex-2`}>
					<section>
						<h2 className="mb-3 font-semibold">{t("Profile.community")}</h2>

						<dl className="flex gap-2 rounded-lg bg-surface p-3 text-center">
							{communityStats.map(({ label, value }) => (
								<div key={label} className="flex flex-1 flex-col-reverse">
									<dt className="text-xs font-semibold text-highlight">
										{label}
									</dt>
									<dd className="text-lg font-bold">{value}</dd>
								</div>
							))}
						</dl>
					</section>

					<Separator variant="secondary" />

					<section>
						<h2 className="mb-3 font-semibold">{t("Profile.accountInfo")}</h2>

						<dl className="flex flex-col gap-3 text-sm">
							<div className="flex justify-between gap-3">
								<dt>{t("Profile.email")}</dt>
								<dd className="text-end text-secondary">{user.email}</dd>
							</div>

							<div className="flex justify-between gap-3">
								<dt>{t("Profile.memberSince")}</dt>
								<dd className="text-end text-secondary">{memberSince}</dd>
							</div>
						</dl>
					</section>
				</div>
			</div>
		</div>
	);
};

export default Profile;
