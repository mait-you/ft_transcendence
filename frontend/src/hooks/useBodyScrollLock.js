import { useEffect } from "react";

let originalOverflow = "";
let lockCount = 0;

const useBodyScrollLock = (open) => {
	useEffect(() => {
		if (!open) return;

		if (lockCount === 0) {
			originalOverflow = document.body.style.overflow;
			document.body.style.overflow = "hidden";
		}

		lockCount++;

		return () => {
			lockCount--;

			if (lockCount === 0)
				document.body.style.overflow = originalOverflow;
		};
	}, [open]);
};

export default useBodyScrollLock;
