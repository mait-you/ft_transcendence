import type { ReactNode } from "react";
import { Card, Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { Alert, Button } from "@/components/ui";

import { type ResultsStateStyleProps, resultsStateStyles } from "./resultsStateStyles";

export interface ResultsStateProps extends ResultsStateStyleProps {
	loading: boolean;
	error?: { message: string; title?: string } | null;
	isEmpty: boolean;
	emptyMessage?: string;
	skeletonClassName?: string;
	loadingClassName?: string;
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
	loadingClassName,
	skeletonCount = 3,
	loadingFallback,
	onRetry,
	children,
}: ResultsStateProps) => {
	const { t } = useTranslation();
	const styles = resultsStateStyles({ layout });
	const resolvedEmptyMessage = emptyMessage ?? t("ResultsState.noResults");

	if (loading) {
		if (loadingFallback) {
			return <>{loadingFallback}</>;
		}

		const count = layout === "list" || layout === "grid" ? skeletonCount : 1;

		return (
			<div
				role="status"
				aria-label={t("ResultsState.loading")}
				className={styles.loading({ className: loadingClassName })}
			>
				{Array.from({ length: count }, (_, index) => (
					<Skeleton
						key={index}
						aria-hidden="true"
						className={styles.skeleton({ className: skeletonClassName })}
					/>
				))}
			</div>
		);
	}

	if (error) {
		return (
			<Alert variant="danger" title={error.title ?? error.message} className={styles.error()}>
				{error.title && <span className="block">{error.message}</span>}
				{onRetry && (
					<Button size="sm" variant="primary" onPress={onRetry} className="mt-3">
						{t("ResultsState.tryAgain")}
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
