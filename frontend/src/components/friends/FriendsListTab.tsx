import { Spinner } from "@heroui/react";
import { useTranslation } from "react-i18next";
import useInfiniteScroll from "react-infinite-scroll-hook";

import { Button, ResultsState } from "@/components/ui";
import { useFriends } from "@/hooks";

import { DiscoverUserRow } from "./DiscoverUserRow";

export interface FriendsListTabProps {
	isSaving: boolean;
	unfriend: (id: string) => Promise<boolean>;
}

export const FriendsListTab = ({ isSaving, unfriend }: FriendsListTabProps) => {
	const { t } = useTranslation();
	const { friends, loading, loadingMore, loadMoreFailed, hasNextPage, loadMore, error, refetch } =
		useFriends();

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
			isEmpty={friends.length === 0}
			emptyMessage={t("FriendsListTab.emptyFriends")}
			layout="list"
			skeletonClassName="h-16 w-full"
		>
			<div className="flex flex-col gap-3 w-full">
				{friends.map(({ id, friend }) => (
					<DiscoverUserRow key={id} user={friend}>
						<Button
							size="sm"
							variant="danger-soft"
							isDisabled={isSaving}
							onClick={() => void unfriend(id)}
						>
							{t("FriendsListTab.unfriend")}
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

export default FriendsListTab;
