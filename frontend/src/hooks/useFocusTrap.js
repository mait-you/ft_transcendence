import { useEffect } from "react";

const useFocusTrap = (open, dialogRef) => {
	useEffect(() => {
		if (!open) return;

		const dialog = dialogRef.current;
		if (!dialog) return;

		const handleKeyDown = (event) => {
			if (event.key !== "Tab") return;

			const focusableElements = Array.from(
				dialog.querySelectorAll(
					"button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href]",
				),
			).filter((element) => element.getClientRects().length > 0);

			if (focusableElements.length === 0) {
				event.preventDefault();
				dialog.focus();
				return;
			}

			if (document.activeElement === dialog) {
				event.preventDefault();

				if (event.shiftKey) {
					last.focus();
				} else {
					first.focus();
				}
				return;
			}

			const first = focusableElements[0];
			const last = focusableElements[focusableElements.length - 1];

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}

			if (!dialog.contains(document.activeElement)) {
				event.preventDefault();

				if (event.shiftKey) {
					last.focus();
				} else {
					first.focus();
				}
			}
		};

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [open, dialogRef]);
};

export default useFocusTrap;
