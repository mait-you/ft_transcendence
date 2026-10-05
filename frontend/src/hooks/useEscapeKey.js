import { useEffect } from "react";

const useEscapeKey = (enabled, onClose) => {
	useEffect(() => {
		if (!enabled) return;

		const handleKeyDown = (event) => {
			if (event.key === "Escape") onClose?.();
		};

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [enabled, onClose]);
};

export default useEscapeKey;
