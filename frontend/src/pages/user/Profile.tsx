import { Badge, Description, Separator } from "@heroui/react";
import { LuCamera, LuPencil } from "react-icons/lu";

import { Avatar, Button, Chip } from "@/components/ui";
import { useLanguage } from "@/hooks";
import { useAuth } from "@/hooks/auth/useAuth";
import { formatDate } from "@/utils/formatDate";

const panel = "rounded-xl border-thin border-default bg-surface-raised shadow-raised";

const communityStats = [
	{ label: "Friends", value: 254 },
	{ label: "Events", value: 86 },
	{ label: "Tickets", value: 76 },
];

export const Profile = () => {
	const { user } = useAuth();
	const { language } = useLanguage();

	if (!user) return null;

	const joined = formatDate(String(user.created_at), language);
	const memberSince = `${joined.day} ${joined.month} ${joined.year}`;

	const profileFields = [
		{ label: "Bio", value: user.bio || "No bio yet." },
		{ label: "Location", value: user.location || "No location added." },
		{ label: "Display name", value: user.display_name || "No display name set." },
	];

	return (
		<div className="max-w-page mx-auto flex w-full flex-col gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-8 lg:px-8">
			<header className={`flex flex-col overflow-hidden ${panel}`}>
				<div className="relative h-32 bg-primary sm:h-40">
					{user.banner_url && (
						<img src={user.banner_url} alt="" className="size-full object-cover" />
					)}

					<div className="absolute inset-0 bg-linear-to-t from-surface-raised to-transparent" />

					<Button
						variant="secondary"
						size="sm"
						isIconOnly
						radius="full"
						className="absolute end-3 top-3"
					>
						<LuCamera />
					</Button>
				</div>

				<div className="relative -mt-10 flex items-center gap-4 px-4 pb-4 sm:gap-6 sm:px-6 sm:pb-6">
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
			</header>

			<div className="flex flex-col gap-4 sm:gap-6 lg:flex-row">
				<section className={`${panel} p-4 sm:p-6 lg:flex-4`}>
					<h2 className="text-xl font-semibold">About</h2>

					<div className="mt-4 flex flex-col gap-3">
						{profileFields.map(({ label, value }, index) => (
							<div key={label}>
								{index > 0 && <Separator variant="secondary" className="mb-3" />}

								<div className="flex items-start justify-between gap-3">
									<div>
										<h3 className="font-semibold">{label}</h3>
										<p className="text-secondary">{value}</p>
									</div>

									<Button variant="ghost-soft" size="sm" isIconOnly radius="full">
										<LuPencil />
									</Button>
								</div>
							</div>
						))}
					</div>
				</section>

				<div className={`${panel} flex min-w-0 flex-col gap-5 p-4 sm:p-6 lg:flex-2`}>
					<section>
						<h2 className="mb-3 font-semibold">Community</h2>

						<dl className="flex gap-2 rounded-lg bg-surface p-3 text-center">
							{communityStats.map(({ label, value }) => (
								<div key={label} className="flex min-w-0 flex-1 flex-col-reverse">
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
						<h2 className="mb-3 font-semibold">Account information</h2>

						<dl className="flex flex-col gap-3 text-sm">
							<div className="flex justify-between gap-3">
								<dt>Email</dt>
								<dd className="text-end text-secondary">{user.email}</dd>
							</div>

							<div className="flex justify-between gap-3">
								<dt>Member since</dt>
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
