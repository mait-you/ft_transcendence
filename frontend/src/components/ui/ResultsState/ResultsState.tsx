import { Card, Skeleton } from "@heroui/react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Alert, Button } from "@/components/ui";

import { resultsStateStyles, type ResultsStateStyleProps } from "./resultsStateStyles";

export interface ResultsStateProps extends ResultsStateStyleProps {
	loading: boolean;
	error?: { message: string } | null;
	isEmpty: boolean;
	emptyMessage?: string;
	skeletonClassName?: string;
	skeletonCount?: number;
	loadingFallback?: ReactNode;
	onRetry?: () => void;
	children: ReactNode;
}

export const ResultsState = ({
	loading,
	error,
	isEmpty,
	emptyMessage,
	layout,
	skeletonClassName,
	skeletonCount = 3,
	loadingFallback,
	onRetry,
	children,
}: ResultsStateProps) => {
	const { t } = useTranslation();
	const styles = resultsStateStyles({ layout });
	const resolvedEmptyMessage = emptyMessage ?? t("common.noResults");

	if (loading) {
		const renderSkeleton = (key?: number) => (
			<Skeleton key={key} className={styles.skeleton({ className: skeletonClassName })} />
		);

		if (loadingFallback) {
			return <>{loadingFallback}</>;
		}

		if (layout === "list" || layout === "grid") {
			return (
				<div className={styles.loading()}>
					{Array.from({ length: skeletonCount }, (_, i) => renderSkeleton(i))}
				</div>
			);
		}

		return renderSkeleton();
	}

	if (error) {
		return (
			<Alert variant="danger" title={error.message} className={styles.error()}>
				{onRetry && (
					<Button size="sm" variant="primary" onPress={onRetry} className="mt-3">
						{t("common.tryAgain")}
					</Button>
				)}
			</Alert>
		);
	}

	if (isEmpty) {
		return (
			<Card className={styles.empty()}>
				<Card.Content className={styles.emptyContent()}>
					{resolvedEmptyMessage}
				</Card.Content>
			</Card>
		);
	}

	return <>{children}</>;
};

export default ResultsState;
