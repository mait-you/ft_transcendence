import { useEffect, useState } from "react";

import { createFilePreview, type FilePreview } from "@/utils/filePreview";

export const useBlobPreview = (file: Blob | null | undefined): string | null => {
	const [preview, setPreview] = useState<{ file: Blob; preview: FilePreview } | null>(null);

	useEffect(() => {
		if (!file) {
			return;
		}

		let cancelled = false;
		let created: FilePreview | null = null;

		queueMicrotask(() => {
			if (cancelled) {
				return;
			}
			created = createFilePreview(file);
			setPreview({ file, preview: created });
		});

		return () => {
			cancelled = true;
			created?.revoke();
		};
	}, [file]);

	return file && preview?.file === file ? preview.preview.url : null;
};

export default useBlobPreview;
