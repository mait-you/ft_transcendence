import { Card, Skeleton } from "@heroui/react";
import type { ReactNode } from "react";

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
	emptyMessage = "No results found.",
	layout,
	skeletonClassName,
	skeletonCount = 3,
	loadingFallback,
	onRetry,
	children,
}: ResultsStateProps) => {
	const styles = resultsStateStyles({ layout });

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
						Please try again
					</Button>
				)}
			</Alert>
		);
	}

	if (isEmpty) {
		return (
			<Card className={styles.empty()}>
				<Card.Content className={styles.emptyContent()}>{emptyMessage}</Card.Content>
			</Card>
		);
	}

	return <>{children}</>;
};

export default ResultsState;
