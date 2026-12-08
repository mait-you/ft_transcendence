import { useState } from "react";

export const useEventSelection = <T extends { id: string }>(events: T[]) => {
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [isOpen, setIsOpen] = useState(false);
	const selectedEvent = events.find((e) => e.id === selectedId) ?? null;

	// If the selected event disappears (deleted, unpublished, filtered out),
	// forget the selection so a later refetch cannot pop the modal back open.
	// Adjusting state during render is React's supported way to derive it from
	// changed props/data without a cascading effect.
	if (selectedId !== null && !selectedEvent) {
		setSelectedId(null);
		setIsOpen(false);
	}

	const openEvent = (id: string) => {
		setSelectedId(id);
		setIsOpen(true);
	};

	const onOpenChange = (open: boolean) => {
		setIsOpen(open);
		if (!open) {
			setSelectedId(null);
		}
	};

	return {
		selectedId,
		setSelectedId,
		selectedEvent,
		isOpen,
		setIsOpen,
		openEvent,
		onOpenChange,
	};
};

export default useEventSelection;
