export interface ApiSuccessResponse<T> {
	status: "success";
	data: T;
}

export interface ApiErrorResponse {
	status: "error" | "fail";
	message: string;
}

export interface PaginationQuery {
	page?: number;
	limit?: number;
}

export interface Pagination {
	page: number;
	limit: number;
	totalPages: number;
	totalItems: number;
}
