import { useRef } from "react";
import { createPortal } from "react-dom";

import useEscapeKey from "@/hooks/useEscapeKey";

const modalSizes = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-xl",
};

const modalPosistion = {
	center: "items-center justify-center",
	topCenter: "items-start justify-center",
};

const ModalHeader = ({ className = "", children }) => {
	return <div className={`p-4 ${className}`}>{children}</div>;
};

const ModalBody = ({ className = "", children }) => {
	return <div className={`p-4 ${className}`}>{children}</div>;
};

const ModalFooter = ({ className = "", children }) => {
	return <div className={`flex justify-end gap-2 p-4 ${className}`}>{children}</div>;
};

const Modal = ({ open, onClose, size = "md", className = "", position = "center", children }) => {
	const currentSize = modalSizes[size] ?? modalSizes.md;
	const currentPosistion = modalPosistion[position] ?? modalPosistion.center;

	useEscapeKey(open, onClose);
	if (!open) return null;

	return createPortal(
		<div className={`fixed inset-0 z-50 p-4 flex ${currentPosistion}`}>
			<div className="absolute inset-0 bg-black/50" onClick={onClose} />

			<div
				className={`relative w-full ${currentSize} rounded-lg border border-border-default bg-bg-default shadow-lg ${className}`}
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
