import { useEffect, useRef } from "react";

const modalSizes = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-xl",
};

const Modal = ({ open, onClose, size = "md", header, footer, children }) => {
	const dialogRef = useRef(null);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (event) => event.key === "Escape" && onClose();
		document.addEventListener("keydown", handleKeyDown);

		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose]);

	useEffect(() => {
		if (!open) return;

		const previouslyFocused = document.activeElement;

		dialogRef.current?.focus();

		return () => previouslyFocused?.focus?.();
	}, [open]);

	if (!open) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/50" onClick={onClose} />

			<div
				ref={dialogRef}
				tabIndex={-1}
				className={`relative w-full ${modalSizes[size]} rounded-lg border border-border-default bg-bg-default shadow-lg`}
			>
				{header && <div className="border-b border-border-default p-4">{header}</div>}

				<div className="p-4">{children}</div>

				{footer && <div className="border-t border-border-default p-4">{footer}</div>}
			</div>
		</div>
	);
};

export default Modal;
