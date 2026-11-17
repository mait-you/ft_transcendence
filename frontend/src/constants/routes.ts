export const ROUTES = {
	HOME: "/",
	PROFILE: "/profile",
	MY_TICKETS: "/my-tickets",
	DASHBOARD: "/dashboard",
	ADMIN_DASHBOARD: "/admin-dashboard",
	SYSTEM_STATUS: "/admin/status",
	LOGIN: "/login",
	SIGNUP: "/signup",
	AUTH_CALLBACK: "/auth/callback",
	CREATE_EVENT: "/create-event",
	HELP: "/help",
	CONTACT: "/contact",
	BECOME_ORGANIZER: "/become-organizer",
	EVENT_DETAILS: "/events/:id",
	DESIGN_SYSTEM: "/design-system",
	FORGET_PASSWORD: "/forget-password",
	TERMS: "/terms",
	PRIVACY: "/privacy",
	ERROR: "*",
} as const;

export default ROUTES;
