import { createContext } from "react";
import type { NotificationDTO } from "@/types";

export interface NotificationContextValue {
	notifications: NotificationDTO[];
	unreadCount: number;
	loading: boolean;
	error: string | null;
	refresh: () => void;
}

export const NotificationContext = createContext<NotificationContextValue | null>(null);
