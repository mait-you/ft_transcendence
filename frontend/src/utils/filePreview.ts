export interface FilePreview {
	url: string;
	revoke: () => void;
}

export const createFilePreview = (blob: Blob): FilePreview => {
	const url = URL.createObjectURL(blob);
	return {
		url,
		revoke: () => URL.revokeObjectURL(url),
	};
};
