import { Spinner } from "@heroui/react";
import { useTranslation } from "react-i18next";
import useInfiniteScroll from "react-infinite-scroll-hook";

import { Button, ResultsState } from "@/components/ui";
import { useIncomingRequests } from "@/hooks";

import { DiscoverUserRow } from "./DiscoverUserRow";

export interface IncomingRequestsTabProps {
	isSaving: boolean;
	acceptRequest: (id: string) => Promise<boolean>;
	rejectRequest: (id: string) => Promise<boolean>;
}

export const IncomingRequestsTab = ({
	isSaving,
	acceptRequest,
	rejectRequest,
}: IncomingRequestsTabProps) => {
	const { t } = useTranslation();
	const {
		incomingRequests,
		loading,
		loadingMore,
		loadMoreFailed,
		hasNextPage,
		loadMore,
		error,
		refetch,
	} = useIncomingRequests();

	const [sentryRef] = useInfiniteScroll({
		loading: loadingMore,
		hasNextPage,
		onLoadMore: loadMore,
		disabled: loadMoreFailed,
		rootMargin: "0px 0px 48px 0px",
	});

	return (
		<ResultsState
			loading={loading}
			error={error ? { message: error } : null}
			onRetry={() => void refetch()}
			isEmpty={incomingRequests.length === 0}
			emptyMessage={t("IncomingRequestsTab.emptyIncoming")}
			layout="list"
			skeletonClassName="h-16 w-full"
		>
			<div className="flex flex-col gap-3 w-full">
				{incomingRequests.map(({ id, sender }) => (
					<DiscoverUserRow key={id} user={sender}>
						<div className="flex shrink-0 items-center gap-2">
							<Button
								size="sm"
								variant="primary"
								isDisabled={isSaving}
								onClick={() => void acceptRequest(id)}
							>
								{t("IncomingRequestsTab.accept")}
							</Button>
							<Button
								size="sm"
								variant="danger-soft"
								isDisabled={isSaving}
								onClick={() => void rejectRequest(id)}
							>
								{t("IncomingRequestsTab.reject")}
							</Button>
						</div>
					</DiscoverUserRow>
				))}

				{(hasNextPage || loadingMore) && (
					<div ref={sentryRef} className="flex justify-center py-2">
						{loadingMore && <Spinner size="sm" />}
					</div>
				)}
			</div>
		</ResultsState>
	);
};

export default IncomingRequestsTab;
