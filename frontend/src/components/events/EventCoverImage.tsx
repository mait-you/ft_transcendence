import type { ImgHTMLAttributes } from "react";

import { useFilePreview } from "@/hooks";

type CoverProps = ImgHTMLAttributes<HTMLImageElement> & { src: string };

function PrivateCoverImage({ src, ...props }: CoverProps) {
	const url = useFilePreview(src);

	return url ? <img src={url} {...props} /> : null;
}

export function EventCoverImage({
	src,
	isPublished = false,
	...props
}: CoverProps & { isPublished?: boolean }) {
	if (!isPublished) {
		return <PrivateCoverImage key={src} src={src} {...props} />;
	}

	return <img src={src} {...props} />;
}

export default EventCoverImage;
