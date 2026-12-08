import type { ReactNode } from "react";
import { Modal } from "@heroui/react";

export interface EventModalMessageProps {
	children: ReactNode;
	label: string;
	isOpen?: boolean;
	onOpenChange?: (isOpen: boolean) => void;
}

export const EventModalMessage = ({
	children,
	label,
	isOpen,
	onOpenChange,
}: EventModalMessageProps) => {
	return (
		<Modal.Backdrop variant="blur" isOpen={isOpen} onOpenChange={onOpenChange}>
			<Modal.Container placement="center" size="sm">
				<Modal.Dialog
					aria-label={label}
					className="rounded-lg border-thin border-default bg-surface-overlay text-start text-default shadow-overlay"
				>
					<Modal.CloseTrigger />
					<Modal.Body className="flex flex-col gap-3 p-6">{children}</Modal.Body>
				</Modal.Dialog>
			</Modal.Container>
		</Modal.Backdrop>
	);
};

export default EventModalMessage;
