import { createContext } from "react";
import type { NotificationDTO } from "@/types";

export interface NotificationContextValue {
	notifications: NotificationDTO[];
	unreadCount: number;
	loading: boolean;
	error: string | null;
	actionError: string | null;
	clearActionError: () => void;
	refresh: () => void;
	isConnected: boolean;
	markRead: (id: string) => Promise<void>;
	markAllRead: () => Promise<void>;
}

export const NotificationContext = createContext<NotificationContextValue | null>(null);
