import type { EventStatus } from "@/types";

export type StatusColor = "default" | "primary" | "success" | "warning" | "danger";

export const statusMap: Record<EventStatus, StatusColor> = {
	published: "success",
	approved: "primary",
	pending: "warning",
	rejected: "danger",
	suspended: "danger",
	completed: "default",
	draft: "default",
};
