import { useRef } from "react";
import { createPortal } from "react-dom";

import useEscapeKey from "@/hooks/useEscapeKey";
import useFocus from "@/hooks/useFocus";

const modalSizes = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-xl",
};

const ModalHeader = ({ className = "", children }) => {
	return <div className={`p-4 ${className}`}>{children}</div>;
};

const ModalBody = ({ className = "", children }) => {
	return <div className={`p-4 ${className}`}>{children}</div>;
};

const ModalFooter = ({ className = "", children }) => {
	return (
		<div className={`flex justify-end gap-2 p-4 ${className}`}>
			{children}
		</div>
	);
};

const Modal = ({ open, onClose, size = "md", className = "", children }) => {
	const dialogRef = useRef(null);

	useEscapeKey(open, onClose);
	useFocus(open, dialogRef);

	if (!open) return null;

	return createPortal(
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/50" onClick={onClose} />

			<div
				ref={dialogRef}
				tabIndex={-1}
				className={`relative w-full ${modalSizes[size]} rounded-lg border border-border-default bg-bg-default shadow-lg ${className}`}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
};

Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal;
