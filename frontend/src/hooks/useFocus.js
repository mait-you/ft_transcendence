import { useEffect } from "react";

const useFocus = (enabled, ref) => {
	useEffect(() => {
		if (!enabled) return;

		const previouslyFocused = document.activeElement;

		ref.current?.focus();

		return () => {
			previouslyFocused?.focus?.();
		};
	}, [enabled, ref]);
};

export default useFocus;
