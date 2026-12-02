import { Toast } from "@heroui/react";

interface NotificationToastOptions {
	message: string;
	actionLabel: string;
	onAction: () => void;
}

export const showNotificationToast = ({
	message,
	actionLabel,
	onAction,
}: NotificationToastOptions) => {
	Toast.toast(message, {
		variant: "accent",
		timeout: 6000,
		actionProps: { children: actionLabel, onPress: onAction },
	});
};
