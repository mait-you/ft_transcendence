import { useEffect } from "react";

const useFocusTrap = (open, dialogRef) => {
	useEffect(() => {
		if (!open) return;

		const dialog = dialogRef.current;
		if (!dialog) return;

		const handleKeyDown = (event) => {
			if (event.key !== "Tab") return;

			const focusableElements = dialog.querySelectorAll(
				"button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href]",
			);

			if (focusableElements.length === 0) {
				event.preventDefault();
				dialog.focus();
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
