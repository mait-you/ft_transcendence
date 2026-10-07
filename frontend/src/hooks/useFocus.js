import { useEffect } from "react";

const useFocus = (open, dialogRef) => {
	useEffect(() => {
		if (!open) return;

		// document.activeElement is The element currently focused :)
		if (!dialogRef?.current.contains(document.activeElement)) dialogRef?.current.focus();
	}, [open, dialogRef]);
};

export default useFocus;
