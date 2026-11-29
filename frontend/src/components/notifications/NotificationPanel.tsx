import { useTranslation } from "react-i18next";

import { Alert, Button, Chip, ResultsState } from "@/components/ui";
import { useNotifications } from "@/hooks";

import { NotificationItem } from "./NotificationItem";

export const NotificationPanel = () => {
	const { t } = useTranslation();
	const {
		notifications,
		unreadCount,
		loading,
		error,
		refresh,
		isConnected,
		markRead,
		markAllRead,
	} = useNotifications();
	const isEmpty = notifications.length === 0;

	return (
		<div className="w-full">
			<div className="flex items-center gap-2 border-b border-default px-4 py-3">
				<h2 className="flex-1 font-semibold text-default">{t("Notifications.title")}</h2>
				{unreadCount > 0 && <Chip size="sm">{unreadCount}</Chip>}
				<Button
					size="sm"
					variant="ghost"
					onPress={() => void markAllRead()}
					isDisabled={unreadCount === 0 || loading}
				>
					{t("Notifications.markAllRead")}
				</Button>
			</div>

			<div className="max-h-96 overflow-y-auto p-2">
				{error && !isEmpty && <Alert variant="danger" title={error} className="mb-2" />}
				<ResultsState
					loading={loading}
					error={isEmpty ? (error ? { message: error } : null) : null}
					isEmpty={isEmpty && !error}
					emptyMessage={t("Notifications.empty")}
					skeletonCount={3}
					skeletonClassName="h-16"
					layout="list"
					onRetry={refresh}
				>
					<ul className="grid gap-1">
						{notifications.map((notification) => (
							<NotificationItem
								key={notification.id}
								notification={notification}
								onRead={(id) => void markRead(id)}
							/>
						))}
					</ul>
				</ResultsState>
			</div>

			{!isConnected && !loading && (
				<p
					role="status"
					className="border-t border-default px-4 py-2 text-xs text-tertiary"
				>
					{t("Notifications.reconnecting")}
				</p>
			)}
		</div>
	);
};
