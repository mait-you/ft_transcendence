import { Button } from "@/components/ui";
import { useTranslation } from "react-i18next";
import { AlertDialog } from "@heroui/react";
import type { OrganizerEvent } from "@/types";

interface DeleteEventModalProps {
	event: OrganizerEvent | null;
	isDeleting: boolean;
	onClose: () => void;
	onConfirm: (id: string) => void;
}

export const DeleteEventModal = ({
	event,
	isDeleting,
	onClose,
	onConfirm,
}: DeleteEventModalProps) => {
	const { t } = useTranslation();

	return (
		<AlertDialog
			isOpen={event !== null}
			onOpenChange={(isOpen) => {
				if (!isOpen) {
					onClose();
				}
			}}
		>
			<AlertDialog.Backdrop variant="opaque">
				<AlertDialog.Container size="md" placement="center">
					<AlertDialog.Dialog
						role="alertdialog"
						aria-labelledby="delete-dialog-title"
						aria-describedby="delete-dialog-description"
						className="rounded-xl border-thin border-default bg-surface-overlay p-6 shadow-raised"
					>
						<AlertDialog.CloseTrigger />
						<AlertDialog.Header>
							<AlertDialog.Icon />
							<h3
								id="delete-dialog-title"
								className="font-display text-lg font-bold text-default"
							>
								{t("DeleteEventModal.modalDeleteTitle")}
							</h3>
						</AlertDialog.Header>

						<AlertDialog.Body>
							<p
								id="delete-dialog-description"
								className="text-sm text-secondary leading-relaxed"
							>
								{t("DeleteEventModal.modalDeleteMessage", {
									title: event?.title,
								})}
							</p>
						</AlertDialog.Body>

						<AlertDialog.Footer className="flex justify-end gap-3">
							<Button
								variant="secondary"
								size="sm"
								isDisabled={isDeleting}
								onClick={onClose}
							>
								{t("DeleteEventModal.modalCancel")}
							</Button>
							<Button
								variant="danger"
								size="sm"
								isPending={isDeleting}
								isDisabled={isDeleting}
								onClick={() => event && onConfirm(event.id)}
							>
								{isDeleting
									? t("DeleteEventModal.modalDeleting")
									: t("DeleteEventModal.modalDelete")}
							</Button>
						</AlertDialog.Footer>
					</AlertDialog.Dialog>
				</AlertDialog.Container>
			</AlertDialog.Backdrop>
		</AlertDialog>
	);
};
