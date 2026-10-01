import { useEffect, useState } from "react";
import initials from "initials";

const sizes = {
	sm: "size-8 text-xs",
	md: "size-10 text-sm",
	lg: "size-12 text-base",
	xl: "size-16 text-lg",
};

const variants = {
	primary: "bg-bg-primary-subdued text-text-primary",
	secondary: "bg-bg-default text-text-secondary",
};

const Avatar = ({
	src,
	name = "",
	size = "md",
	variant = "primary",
	className = "",
}) => {
	const [imageError, setImageError] = useState(false);
	const currentSize = sizes[size] ?? sizes.md;
	const currentVariant = variants[variant] ?? variants.primary;
	const currentFallback = name
		? initials(name).slice(0, 2).toUpperCase()
		: "?";

	useEffect(() => setImageError(false), [src]);

	return (
		<div
			className={`flex items-center justify-center overflow-hidden rounded-full border ${currentSize} ${currentVariant} ${className}`}
		>
			{src && !imageError ? (
				<img
					src={src}
					alt=""
					className="size-full object-cover"
					onError={() => setImageError(true)}
				/>
			) : (
				<span>{currentFallback}</span>
			)}
		</div>
	);
};

export default Avatar;
