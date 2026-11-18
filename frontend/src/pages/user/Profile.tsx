import { Description, Badge, Separator } from "@heroui/react";
import { LuCamera, LuPencil } from "react-icons/lu";

import { Avatar, Chip, Button } from "@/components/ui";
import { useAuth } from "@/hooks/auth/useAuth";
import { useLanguage } from "@/hooks";
import { formatDate } from "@/utils/formatDate";

export const Profile = () => {
	const { user } = useAuth();
	const { language } = useLanguage();

	if (!user) return null;

	const joined = formatDate(String(user.created_at), language);

	return (
		<div className="mx-auto flex w-full max-w-page flex-col gap-3 p-4 md:p-7">
			<div className="overflow-hidden rounded-xl border-thin border-default bg-surface-raised shadow-raised">
				<div className="relative h-40 bg-primary">
					{user.banner_url && (
						<img
							src={user.banner_url}
							alt="Profile banner"
							className="size-full object-cover"
						/>
					)}

					<div className="absolute inset-0 bg-linear-to-t from-surface-raised to-transparent" />

					<Button
						variant="secondary"
						size="md"
						isIconOnly
						radius="full"
						className="absolute top-2.5 inset-e-3"
						// onClick={() => setIsEditingBanner(true)}
					>
						<LuCamera />
					</Button>
				</div>

				<div className="relative -mt-14 flex items-end gap-4 px-6 pb-5">
					<Badge.Anchor>
						<Avatar
							name={user.display_name}
							src={user.avatar_url ?? undefined}
							className="size-28"
							animate="hover"
							outline
						/>

						<Badge
							placement="top-left"
							size="sm"
							className="bg-transparent border-none"
						>
							<Button
								variant="secondary"
								size="sm"
								isIconOnly
								radius="full"
								// onClick={() => setIsEditing(true)}
							>
								<LuCamera />
							</Button>
						</Badge>
					</Badge.Anchor>

					<div className="flex flex-col gap-2">
						<h1 className="text-2xl font-bold">{user.display_name}</h1>
						<div className="flex items-center gap-3">
							<Chip variant="soft" size="sm">
								{user.user_role}
							</Chip>
							{user.username && <Description>@{user.username}</Description>}
						</div>
					</div>
				</div>
			</div>

			<div className="grid gap-3 md:grid-cols-3">
				<div className="rounded-xl border-thin border-default bg-surface-raised p-6 flex flex-col gap-4 shadow-raised md:col-span-2">
					<div>
						<div className="mb-3 flex items-center justify-between">
							<h2 className="text-xl font-semibold">About</h2>

							<Button
								variant="ghost-soft"
								size="sm"
								isIconOnly
								radius="full"
								aria-label="Edit bio"
								// onClick={() => setIsEditingBio(true)}
							>
								<LuPencil />
							</Button>
						</div>

						<p className="text-secondary">{user.bio || "No bio available."}</p>
					</div>
					<Separator variant="secondary" />

					<div className="mb-3 flex items-center justify-between">
						<div>
							<h2 className=" font-semibold">Location</h2>
							<p className="text-secondary">{user.location || "No bio available."}</p>
						</div>

						<Button
							variant="ghost-soft"
							size="sm"
							isIconOnly
							radius="full"
							aria-label="Edit bio"
							// onClick={() => setIsEditingBio(true)}
						>
							<LuPencil />
						</Button>
					</div>

					<div className="mb-3 flex items-center justify-between">
						<div>
							<h2 className=" font-semibold">Display Name</h2>
							<p className="text-secondary">
								{user.display_name || "No bio available."}
							</p>
						</div>

						<Button
							variant="ghost-soft"
							size="sm"
							isIconOnly
							radius="full"
							aria-label="Edit bio"
							// onClick={() => setIsEditingBio(true)}
						>
							<LuPencil />
						</Button>
					</div>

					<div className="mb-3 flex items-center justify-between">
						<div>
							<h2 className=" font-semibold">User Name</h2>
							<p className="text-secondary">{user.username || "No bio available."}</p>
						</div>

						<Button
							variant="ghost-soft"
							size="sm"
							isIconOnly
							radius="full"
							aria-label="Edit bio"
							// onClick={() => setIsEditingBio(true)}
						>
							<LuPencil />
						</Button>
					</div>
				</div>

				<div className="flex flex-col justify-around gap-6 rounded-xl border-thin border-default bg-surface-raised p-5 shadow-raised">
					<div>
						<h2 className="mb-3 font-semibold">Community</h2>
						<div className="flex justify-around rounded-lg bg-surface p-3">
							{[
								{ label: "Friends", value: 254 },
								{ label: "Events", value: 86 },
								{ label: "Tickets", value: 76 },
							].map((item) => (
								<div key={item.label} className="text-center">
									<p className="text-lg font-bold">{item.value}</p>
									<p className="text-xs font-semibold text-highlight">
										{item.label}
									</p>
								</div>
							))}
						</div>
					</div>

					<div className="flex flex-col gap-3">
						<h2 className="font-semibold">Account information</h2>

						<div className="flex justify-between gap-3 text-sm">
							<span>Email</span>
							<span className="break-all text-end text-secondary">{user.email}</span>
						</div>

						<div className="flex justify-between gap-3 text-sm">
							<span>Member since</span>
							<span className="text-secondary">
								{`${joined.day} ${joined.month} ${joined.year}`}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Profile;
