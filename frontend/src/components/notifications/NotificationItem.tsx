import { useTranslation } from "react-i18next";
import { LuCalendarCheck, LuTicket } from "react-icons/lu";

import { Button } from "@/components/ui";
import { useLanguage } from "@/hooks";
import type { NotificationDTO } from "@/types";
import { formatDate } from "@/utils/formatDate";
import { getNotificationText } from "@/utils/notificationText";

interface NotificationItemProps {
	notification: NotificationDTO;
	onRead: (id: string) => void;
}

const ticketActions = [
	"ticket_booked",
	"ticket_sold",
	"ticket_cancelled",
	"ticket_cancelled_by_attendee",
	"ticket_used",
];

export const NotificationItem = ({ notification, onRead }: NotificationItemProps) => {
	const { t } = useTranslation();
	const { language } = useLanguage();
	const isUnread = !notification.is_read;
	const Icon = ticketActions.includes(notification.payload?.action ?? "")
		? LuTicket
		: LuCalendarCheck;
	const timestamp = notification.created_at
		? formatDate(notification.created_at, language)
		: null;
	const message = getNotificationText(notification, t);
	const content = (
		<>
			<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-raised text-secondary">
				<Icon className="size-4" />
			</span>
			<span className="min-w-0 flex-1">
				<span className="block text-sm">{message}</span>
				{timestamp && (
					<time
						dateTime={notification.created_at ?? undefined}
						className="mt-1 block text-xs text-tertiary"
					>
						{timestamp.day} {timestamp.month}, {timestamp.hour}:{timestamp.minute}
					</time>
				)}
			</span>
			{isUnread && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />}
		</>
	);
	const className = `flex h-auto w-full items-start justify-start gap-3 rounded-md p-3 text-start whitespace-normal transition-colors hover:bg-surface-hovered ${isUnread ? "bg-primary-secondary font-semibold text-default" : "text-secondary"}`;

	return (
		<li>
			{isUnread ? (
				<Button
					variant="ghost"
					className={className}
					onClick={() => onRead(notification.id)}
				>
					{content}
				</Button>
			) : (
				<div className={className}>{content}</div>
			)}
		</li>
	);
};
