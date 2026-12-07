import { useEffect, useRef } from "react";

import { onAdminRefresh, type AdminRefreshPayload } from "@/services/socket";

/**
 * Refetches a list when the server announces a change for its own scope on
 * `admin:refresh`. The handler is kept in a ref so an inline callback does not
 * resubscribe on every render.
 */
export const useAdminRefresh = (scope: AdminRefreshPayload["scope"], refetch: () => void) => {
	const refetchRef = useRef(refetch);

	useEffect(() => {
		refetchRef.current = refetch;
	}, [refetch]);

	useEffect(
		() =>
			onAdminRefresh((payload) => {
				if (payload.scope === scope) {
					refetchRef.current();
				}
			}),
		[scope],
	);
};

export default useAdminRefresh;
