import { Popover } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuBell } from "react-icons/lu";

import { Button } from "@/components/ui";
import { useNotifications } from "@/hooks";
import { getNotificationText } from "@/utils/notificationText";

import { NotificationPanel } from "./NotificationPanel";

export const NotificationBell = () => {
	const { t } = useTranslation();
	const { notifications, unreadCount } = useNotifications();
	const latestUnread = notifications.find((notification) => !notification.is_read);
	const label =
		unreadCount > 0
			? t("Notifications.bellLabel", { count: unreadCount })
			: t("Notifications.title");

	return (
		<Popover>
			<Button variant="ghost-soft" isIconOnly aria-label={label} className="relative">
				<LuBell size={18} aria-hidden />
				{unreadCount > 0 && (
					<span
						className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] leading-4 text-on-bold rtl:-left-1 rtl:right-auto"
						aria-hidden
					>
						{unreadCount > 99 ? "99+" : unreadCount}
					</span>
				)}
			</Button>
			<span className="sr-only" role="status">
				{latestUnread ? getNotificationText(latestUnread, t) : ""}
			</span>
			<Popover.Content
				placement="bottom end"
				className="w-[22rem] max-w-[calc(100vw-1rem)] rounded-lg bg-surface-raised p-0"
			>
				<Popover.Dialog aria-label={t("Notifications.title")} className="p-0">
					<NotificationPanel />
				</Popover.Dialog>
			</Popover.Content>
		</Popover>
	);
};
