import { createPortal } from "react-dom";

import useEscapeKey from "@/hooks/useEscapeKey";

const modalSizes = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-xl",
};

const modalPositions = {
	center: "items-center justify-center",
	topCenter: "items-start justify-center",
};

const ModalHeader = ({ className = "p-4", children, ...props }) => {
	return (
		<div className={className} {...props}>
			{children}
		</div>
	);
};

const ModalBody = ({ className = "p-4", children, ...props }) => {
	return (
		<div className={className} {...props}>
			{children}
		</div>
	);
};

const ModalFooter = ({ className = "p-4 flex justify-end", children, ...props }) => {
	return (
		<div className={className} {...props}>
			{children}
		</div>
	);
};

const Modal = ({
	open,
	isOpen,
	onClose,
	size = "md",
	position = "center",
	className = "",
	children,
	...props
}) => {
	const isModalOpen = Boolean(open ?? isOpen);
	const currentSize = modalSizes[size] ?? modalSizes.md;
	const currentPosition = modalPositions[position] ?? modalPositions.center;

	useEscapeKey(isModalOpen, onClose);
	if (!isModalOpen) return null;

	return createPortal(
		<div className={`fixed inset-x-0 top-14 bottom-0 z-50 flex p-4 ${currentPosition}`}>
			<div
				className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity"
				onClick={onClose}
			/>

			<div
				className={`relative w-full ${currentSize} rounded-xl border-thin border-border-default bg-bg-default shadow-lg ${className}`}
				{...props}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
};

// Compound Component (compound component = several related components)
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal;
