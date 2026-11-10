import { Card, Skeleton } from "@heroui/react";
import type { ReactNode } from "react";

import Alert from "../Alert/Alert";
import { resultsStateStyles } from "./resultsStateStyles";

interface ResultsStateProps {
	loading: boolean;
	error: string | null;
	isEmpty: boolean;
	emptyMessage?: string;
	children: ReactNode;
}

export const ResultsState = ({
	loading,
	error,
	isEmpty,
	emptyMessage = "No results found.",
	children,
}: ResultsStateProps) => {
	const styles = resultsStateStyles();

	if (loading) {
		return <Skeleton className={styles.loading()} />;
	}

	if (error !== null) {
		return (
			<Alert variant="danger" className={styles.error()}>
				{error}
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
