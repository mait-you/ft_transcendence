import { Spinner } from "@heroui/react";
import { useTranslation } from "react-i18next";
import useInfiniteScroll from "react-infinite-scroll-hook";

import { Button, ResultsState } from "@/components/ui";
import { useOutgoingRequests } from "@/hooks";

import { DiscoverUserRow } from "./DiscoverUserRow";

export interface OutgoingRequestsTabProps {
	isSaving: boolean;
	cancelRequest: (id: string) => Promise<boolean>;
}

export const OutgoingRequestsTab = ({ isSaving, cancelRequest }: OutgoingRequestsTabProps) => {
	const { t } = useTranslation();
	const {
		outgoingRequests,
		loading,
		loadingMore,
		loadMoreFailed,
		hasNextPage,
		loadMore,
		error,
		refetch,
	} = useOutgoingRequests();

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
			isEmpty={outgoingRequests.length === 0}
			emptyMessage={t("OutgoingRequestsTab.emptyOutgoing")}
			layout="list"
			skeletonClassName="h-16 w-full"
		>
			<div className="flex flex-col gap-3 w-full">
				{outgoingRequests.map(({ id, receiver }) => (
					<DiscoverUserRow key={id} user={receiver}>
						<Button
							size="sm"
							variant="secondary"
							isDisabled={isSaving}
							onClick={() => void cancelRequest(id)}
						>
							{t("OutgoingRequestsTab.cancel")}
						</Button>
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

export default OutgoingRequestsTab;
