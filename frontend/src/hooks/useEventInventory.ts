import { useCallback, useEffect } from "react";
import { useQueryClient, type QueryClient } from "@tanstack/react-query";

import {
	onEventInventory,
	subscribeToEvent,
	subscribeToSocketState,
	unsubscribeFromEvent,
	type EventInventoryPayload,
	type SocketState,
} from "@/services/socket";

const isRecord = (value: unknown): value is Record<string, unknown> =>
	!!value && typeof value === "object" && !Array.isArray(value);

/** Only patch event-shaped values; unknown cache shapes stay untouched. */
const patchEvent = (value: unknown, eventId: string, remaining: number | null): unknown => {
	if (!isRecord(value) || !("remaining_tickets" in value)) {
		return value;
	}
	if (
		typeof value.id !== "string" ||
		value.id.toLowerCase() !== eventId ||
		value.remaining_tickets === remaining
	) {
		return value;
	}
	return { ...value, remaining_tickets: remaining };
};

const patchEvents = (value: unknown, eventId: string, remaining: number | null): unknown => {
	if (!Array.isArray(value)) {
		return value;
	}
	let changed = false;
	const next = value.map((item) => {
		const patched = patchEvent(item, eventId, remaining);
		changed = changed || patched !== item;
		return patched;
	});
	return changed ? next : value;
};

const patchPage = (value: unknown, eventId: string, remaining: number | null): unknown => {
	if (Array.isArray(value)) {
		return patchEvents(value, eventId, remaining);
	}
	if (!isRecord(value) || !Array.isArray(value.events)) {
		return value;
	}
	const events = patchEvents(value.events, eventId, remaining);
	return events === value.events ? value : { ...value, events };
};

/** Patches known cache shapes; anything else is returned untouched by reference. */
const patchInventory = (old: unknown, eventId: string, remaining: number | null): unknown => {
	if (Array.isArray(old)) {
		return patchEvents(old, eventId, remaining);
	}
	if (!isRecord(old)) {
		return old;
	}
	if (Array.isArray(old.pages)) {
		const original = old.pages as unknown[];
		const pages = original.map((page) => patchPage(page, eventId, remaining));
		const changed = pages.some((page, index) => page !== original[index]);
		return changed ? { ...old, pages } : old;
	}
	return patchPage(old, eventId, remaining);
};

const patchCaches = (queryClient: QueryClient, eventId: string, remaining: number | null) => {
	// The cache key may use a different case than the server id (e.g. a link
	// with an uppercase uuid), so match on the data's id instead of the key.
	queryClient.setQueriesData({ queryKey: ["event"] }, (old: unknown) =>
		patchEvent(old, eventId, remaining),
	);
	queryClient.setQueriesData({ queryKey: ["events"] }, (old: unknown) =>
		patchInventory(old, eventId, remaining),
	);
};

const parsePayload = (payload: unknown, eventId: string): EventInventoryPayload | null => {
	if (!isRecord(payload)) {
		return null;
	}
	if (typeof payload.eventId !== "string" || payload.eventId.toLowerCase() !== eventId) {
		return null;
	}
	if (
		payload.remaining !== null &&
		(typeof payload.remaining !== "number" || !Number.isFinite(payload.remaining))
	) {
		return null;
	}
	return { eventId, remaining: payload.remaining as number | null };
};

/** Short window used to fold a reconnect's per-room acks into one list refetch. */
const LIST_INVALIDATION_DEBOUNCE_MS = 50;

/**
 * Many rooms can become active together (a reconnect re-joins every room), but
 * each ack arrives in its own macrotask. One list refetch per window is enough,
 * so debounce them per client.
 */
interface InventoryWindow {
	/** Pending debounced list invalidation, shared by every hook on the client. */
	timer: number | null;
	/** Number of enabled hooks currently attached to this QueryClient. */
	activeCount: number;
	/** Per-client socket-state subscription, present only while a hook is enabled. */
	detachSocketState: (() => void) | null;
	/** Last socket state observed, or null before the listener's first replay. */
	socketState: SocketState | null;
}

const inventoryWindows = new WeakMap<QueryClient, InventoryWindow>();

const getInventoryWindow = (queryClient: QueryClient): InventoryWindow => {
	let inventoryWindow = inventoryWindows.get(queryClient);
	if (!inventoryWindow) {
		inventoryWindow = {
			timer: null,
			activeCount: 0,
			detachSocketState: null,
			socketState: null,
		};
		inventoryWindows.set(queryClient, inventoryWindow);
	}
	return inventoryWindow;
};

const flushEventLists = (queryClient: QueryClient) => {
	void queryClient.invalidateQueries({ queryKey: ["events"] });
};

const invalidateEventLists = (queryClient: QueryClient) => {
	const inventoryWindow = getInventoryWindow(queryClient);
	if (inventoryWindow.timer !== null) {
		window.clearTimeout(inventoryWindow.timer);
	}
	inventoryWindow.timer = window.setTimeout(() => {
		inventoryWindow.timer = null;
		flushEventLists(queryClient);
	}, LIST_INVALIDATION_DEBOUNCE_MS);
};

const cancelEventListInvalidation = (queryClient: QueryClient) => {
	const inventoryWindow = getInventoryWindow(queryClient);
	if (inventoryWindow.timer !== null) {
		window.clearTimeout(inventoryWindow.timer);
		inventoryWindow.timer = null;
	}
};

/**
 * A window opened before a disconnect belongs to the old connection: flush it
 * on reconnect so the new wave starts from a clean slate instead of merging.
 */
const flushPendingEventLists = (queryClient: QueryClient) => {
	if (getInventoryWindow(queryClient).timer === null) {
		return;
	}
	cancelEventListInvalidation(queryClient);
	flushEventLists(queryClient);
};

/**
 * One socket-state listener per client, attached only while at least one hook
 * is enabled on it. The synchronous replay on registration is ignored: only a
 * real transition from a non-connected state to `connected` flushes the window
 * that belonged to the connection which just closed.
 */
const attachSocketStateListener = (queryClient: QueryClient, inventoryWindow: InventoryWindow) => {
	if (inventoryWindow.detachSocketState) {
		return;
	}
	inventoryWindow.socketState = null;
	inventoryWindow.detachSocketState = subscribeToSocketState((state) => {
		const previous = inventoryWindow.socketState;
		inventoryWindow.socketState = state;
		if (previous !== null && previous !== "connected" && state === "connected") {
			flushPendingEventLists(queryClient);
		}
	});
};

const detachSocketStateListener = (inventoryWindow: InventoryWindow) => {
	inventoryWindow.detachSocketState?.();
	inventoryWindow.detachSocketState = null;
	inventoryWindow.socketState = null;
};

/**
 * Joins the event's inventory room while `enabled`. Pushed inventory patches
 * the React Query caches; becoming active (or re-joining after a reconnect)
 * invalidates the detail and list queries so the fresh count is fetched.
 * Returns nothing: there is no local overlay of the server data.
 */
export const useEventInventory = (eventId: string | undefined | null, enabled = true): void => {
	const queryClient = useQueryClient();
	const key = eventId?.toLowerCase() ?? "";
	const onActive = useCallback(() => {
		if (!key) {
			return;
		}
		void queryClient.invalidateQueries({
			queryKey: ["event"],
			predicate: (query) => {
				const queryKey = query.queryKey as unknown[];
				return (
					queryKey.length > 1 &&
					typeof queryKey[1] === "string" &&
					queryKey[1].toLowerCase() === key
				);
			},
		});
		invalidateEventLists(queryClient);
	}, [key, queryClient]);

	useEffect(() => {
		if (!key || !enabled) {
			return;
		}
		// The pending list window and its socket listener are per client: only the
		// first enabled hook attaches them, and only the last one flushes them.
		const inventoryWindow = getInventoryWindow(queryClient);
		inventoryWindow.activeCount += 1;
		if (inventoryWindow.activeCount === 1) {
			attachSocketStateListener(queryClient, inventoryWindow);
		}

		// Listen before subscribing so a synchronous ack cannot be missed.
		const detach = onEventInventory((payload: unknown) => {
			const inventory = parsePayload(payload, key);
			if (!inventory) {
				return;
			}
			patchCaches(queryClient, key, inventory.remaining);
		});
		subscribeToEvent(key, onActive);

		return () => {
			detach();
			unsubscribeFromEvent(key, onActive);
			inventoryWindow.activeCount -= 1;
			if (inventoryWindow.activeCount === 0) {
				// The window belongs to this client, not to a hook: flushing it
				// keeps the list fresh instead of dropping the last activation.
				flushPendingEventLists(queryClient);
				detachSocketStateListener(inventoryWindow);
			}
		};
	}, [key, enabled, queryClient, onActive]);
};

export default useEventInventory;
