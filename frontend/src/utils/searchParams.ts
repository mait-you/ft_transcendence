export const setOrDeleteParam = (
	params: URLSearchParams,
	key: string,
	value: string | number | boolean | undefined,
): void => {
	if (value === undefined || value === "") {
		params.delete(key);
	} else {
		params.set(key, String(value));
	}
};

export const readPageParam = (params: URLSearchParams, max = 1000): number => {
	const page = Number(params.get("page"));
	if (!Number.isInteger(page) || page < 1) {
		return 1;
	}
	return Math.min(max, page);
};

export const readEnumParam = <T extends string>(
	value: string | null,
	allowed: readonly T[],
	fallback: T,
): T => (value !== null && allowed.includes(value as T) ? (value as T) : fallback);
