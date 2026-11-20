import { Badge, Description } from "@heroui/react";
import { LuCamera } from "react-icons/lu";

import { Avatar, Button, Chip } from "@/components/ui";
import { useLanguage } from "@/hooks";
import type { MeUser } from "@/types";

interface ProfileHeaderProps {
	user: MeUser;
}

export const ProfileHeader = ({ user }: ProfileHeaderProps) => {
	const { language } = useLanguage();

	return (
		<header className="flex flex-col overflow-hidden rounded-xl border-thin border-default bg-surface-raised shadow-raised">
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

			<div className="relative -mt-10 flex items-center gap-4 px-4 sm:gap-6 sm:px-6">
				<Badge.Anchor>
					<Avatar
						name={user.username || user.id}
						alt={user.display_name}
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

				<div className="flex items-center justify-stretch gap-x-3 gap-y-1">
					<div className="flex gap-1 flex-col">
						<h1 className="truncate max-w-content text-2xl font-bold">
							{user.display_name}
						</h1>
						<div className="flex gap-x-2 justify-start items-center">
							{user.username && <Description>@{user.username}</Description>}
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

			<Description className="p-5 ps-10">{user.bio}</Description>
		</header>
	);
};

export default ProfileHeader;
