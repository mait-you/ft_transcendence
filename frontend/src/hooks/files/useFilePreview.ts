import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchPrivateFileBlob } from "@/services/fileService";
import { createFilePreview, type FilePreview } from "@/utils/filePreview";

export const useFilePreview = (source: string | Blob | null | undefined): string | null => {
	const { user } = useAuth();
	const apiPath = typeof source === "string" && source.startsWith("/api/") ? source : null;

	const { data: fetchedBlob } = useQuery({
		queryKey: ["private-file", user?.id ?? null, apiPath],
		queryFn: ({ signal }) => fetchPrivateFileBlob(apiPath!, signal),
		enabled: Boolean(apiPath),
		retry: false,
	});

	const blob = source instanceof Blob ? source : (fetchedBlob ?? null);
	const [preview, setPreview] = useState<{ blob: Blob; preview: FilePreview } | null>(null);

	useEffect(() => {
		if (!blob) {
			return;
		}

		let cancelled = false;
		let created: FilePreview | null = null;

		queueMicrotask(() => {
			if (cancelled) {
				return;
			}
			created = createFilePreview(blob);
			setPreview({ blob, preview: created });
		});

		return () => {
			cancelled = true;
			created?.revoke();
		};
	}, [blob]);

	if (typeof source === "string" && !apiPath) {
		return source || null;
	}

	return blob && preview?.blob === blob ? preview.preview.url : null;
};

export default useFilePreview;
