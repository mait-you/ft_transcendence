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

const ModalHeader = ({ className = "p-2", children }) => {
	return <div className={className}>{children}</div>;
};

const ModalBody = ({ className = "p-2", children }) => {
	return <div className={className}>{children}</div>;
};

const ModalFooter = ({ className = "p-2 flex justify-end", children }) => {
	return <div className={className}>{children}</div>;
};

const Modal = ({ open, onClose, size = "md", className = "", position = "center", children }) => {
	const currentSize = modalSizes[size] ?? modalSizes.md;
	const currentPosistion = modalPosistion[position] ?? modalPosistion.center;

	useEscapeKey(open, onClose);
	if (!open) return null;

	return createPortal(
		<div className={`fixed inset-x-0 top-14 bottom-0 z-50 p-4 flex ${currentPosistion}`}>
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
