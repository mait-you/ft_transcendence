import type { ReactNode } from "react";
import {
	Pagination as HeroPagination,
	type PaginationProps as HeroPaginationProps,
} from "@heroui/react";
import { useTranslation } from "react-i18next";

import { type PaginationStyleProps, paginationStyles } from "./paginationStyles";

export interface PaginationProps
	extends
		Omit<HeroPaginationProps, keyof PaginationStyleProps | "children" | "className">,
		PaginationStyleProps {
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
	icons?: boolean;
	previous?: ReactNode;
	next?: ReactNode;
	className?: string;
	"aria-label"?: string;
}

const getPageItems = (page: number, totalPages: number) => {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, i) => i + 1);
	}

	const items: Array<number | "start-ellipsis" | "end-ellipsis"> = [1];
	const previousPage = Math.max(2, page - 1);
	const nextPage = Math.min(totalPages - 1, page + 1);

	if (previousPage > 2) {
		items.push("start-ellipsis");
	}

	for (let number = previousPage; number <= nextPage; number++) {
		items.push(number);
	}

	if (nextPage < totalPages - 1) {
		items.push("end-ellipsis");
	}

	items.push(totalPages);
	return items;
};

export const Pagination = ({
	page,
	totalPages,
	onPageChange,
	size,
	variant,
	radius,
	icons = true,
	previous,
	next,
	className,
	...props
}: PaginationProps) => {
	const { t } = useTranslation();
	const previousLabel = previous ?? t("Pagination.previous");
	const nextLabel = next ?? t("Pagination.next");

	if (totalPages <= 1) {
		return null;
	}

	const styles = paginationStyles({ size, radius, variant });
	const pageItems = getPageItems(page, totalPages);

	return (
		<HeroPagination
			aria-label={props["aria-label"] ?? t("Pagination.label")}
			{...props}
			className={styles.base({ className })}
		>
			<HeroPagination.Content className={styles.content()}>
				<HeroPagination.Item className={styles.item()}>
					<HeroPagination.Previous
						className={styles.link()}
						isDisabled={page <= 1}
						onPress={() => onPageChange(Math.max(1, Math.min(totalPages, page - 1)))}
					>
						{icons && <HeroPagination.PreviousIcon />}
						<span className="sr-only sm:not-sr-only">{previousLabel}</span>
					</HeroPagination.Previous>
				</HeroPagination.Item>

				{pageItems.map((item) => (
					<HeroPagination.Item key={item} className={styles.item()}>
						{typeof item === "number" ? (
							<HeroPagination.Link
								className={styles.link()}
								isActive={item === page}
								onPress={() => onPageChange(item)}
							>
								{item}
							</HeroPagination.Link>
						) : (
							<HeroPagination.Ellipsis className={styles.ellipsis()} />
						)}
					</HeroPagination.Item>
				))}

				<HeroPagination.Item className={styles.item()}>
					<HeroPagination.Next
						className={styles.link()}
						isDisabled={page >= totalPages}
						onPress={() => onPageChange(Math.min(totalPages, page + 1))}
					>
						<span className="sr-only sm:not-sr-only">{nextLabel}</span>
						{icons && <HeroPagination.NextIcon />}
					</HeroPagination.Next>
				</HeroPagination.Item>
			</HeroPagination.Content>
		</HeroPagination>
	);
};

export default Pagination;
