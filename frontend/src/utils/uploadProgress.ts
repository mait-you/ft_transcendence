import type { AxiosProgressEvent } from "axios";

export type UploadProgressCallback = (percent: number) => void;

export const createUploadProgressHandler =
	(onProgress?: UploadProgressCallback) => (event: AxiosProgressEvent) => {
		if (!onProgress) {
			return;
		}
		if (event.total) {
			onProgress(Math.min(100, Math.round((event.loaded * 100) / event.total)));
		} else if (typeof event.progress === "number") {
			onProgress(Math.min(100, Math.round(event.progress * 100)));
		}
	};
