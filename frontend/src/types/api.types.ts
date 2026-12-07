export interface ApiSuccessResponse<T> {
	status: "success";
	data: T;
}

export interface Pagination {
	page: number;
	limit: number;
	totalPages: number;
	totalItems: number;
}
