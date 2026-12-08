export interface OptionalPaginationQuery {
	page?: number;
	limit?: number;
}

export interface ResolvedOptionalPagination {
	paginated: boolean;
	page: number;
	limit: number;
}

export interface PaginationMeta {
	page: number;
	limit: number;
	totalPages: number;
	totalItems: number;
}

export function resolveOptionalPagination(
	query: OptionalPaginationQuery,
	defaultLimit = 20,
): ResolvedOptionalPagination {
	return {
		paginated: query.page !== undefined || query.limit !== undefined,
		page: query.page ?? 1,
		limit: query.limit ?? defaultLimit,
	};
}

export function optionalPaginationMeta(
	query: OptionalPaginationQuery,
	totalCount: number,
	defaultLimit = 20,
): { meta?: PaginationMeta } {
	const { paginated, page, limit } = resolveOptionalPagination(query, defaultLimit);
	if (!paginated) {
		return {};
	}
	return {
		meta: {
			page,
			limit,
			totalPages: Math.ceil(totalCount / limit),
			totalItems: totalCount,
		},
	};
}
