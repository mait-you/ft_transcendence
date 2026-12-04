import { useQuery } from "@tanstack/react-query";

import { useAuth } from "@/hooks/auth/useAuth";
import { fetchPrivateFileBlob } from "@/services/fileService";

import { useBlobPreview } from "./useBlobPreview";

export const usePrivateFilePreview = (path: string | null | undefined): string | null => {
	const { user } = useAuth();
	const apiPath = typeof path === "string" && path.startsWith("/api/") ? path : null;

	const { data: blob } = useQuery({
		queryKey: ["private-file", user?.id ?? null, apiPath],
		queryFn: ({ signal }) => fetchPrivateFileBlob(apiPath!, signal),
		enabled: Boolean(apiPath),
		retry: false,
	});

	return useBlobPreview(apiPath ? blob : null);
};

export default usePrivateFilePreview;
