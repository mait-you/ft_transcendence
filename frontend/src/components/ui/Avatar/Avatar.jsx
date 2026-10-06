import { useState } from "react";
import initials from "initials";

const sizes = {
	sm: "size-8 text-xs",
	md: "size-10 text-sm",
	lg: "size-12 text-base",
	xl: "size-16 text-lg",
};

const variants = {
	primary: "bg-bg-primary-subdued text-text-primary border-border-primary/30",
	secondary: "bg-bg-default text-text-secondary border-border-default",
};

const Avatar = ({ src, name = "", size = "md", variant = "primary", className = "", ...props }) => {
	// Reset image error when src changes
	const [hasErrorForSrc, setHasErrorForSrc] = useState(null);
	const currentSize = sizes[size] ?? sizes.md;
	const currentVariant = variants[variant] ?? variants.primary;
	const currentFallback = name ? initials(name).slice(0, 2).toUpperCase() : "?";

	return (
		<div
			className={`flex items-center justify-center overflow-hidden rounded-full border-thin ${currentSize} ${currentVariant} ${className}`}
			{...props}
		>
			{src && !(hasErrorForSrc === src) ? (
				<img
					src={src}
					alt={name || "Avatar"}
					className="size-full object-cover"
					onError={() => setHasErrorForSrc(src)}
				/>
			) : (
				<span>{currentFallback}</span>
			)}
		</div>
	);
};

export default Avatar;
