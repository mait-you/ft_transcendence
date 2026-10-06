import { useEffect } from "react";

const useBodyScrollLock = (open) => {
	useEffect(() => {
		if (!open) return;

		const originalOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = originalOverflow;
		};
	}, [open]);
};

export default useBodyScrollLock;
