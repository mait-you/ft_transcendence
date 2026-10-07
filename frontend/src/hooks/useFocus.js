import { useEffect } from "react";

const useFocus = (open, dialogRef) => {
	useEffect(() => {
		if (!open) return;

		// document.activeElement is The element currently focused :)
		const previousFocus = document.activeElement;

		if (dialogRef.current && !dialogRef.current.contains(previousFocus)) {
			dialogRef.current.focus();
		}
		return () => {
			previousFocus?.focus();
		};
	}, [open, dialogRef]);
};

export default useFocus;
