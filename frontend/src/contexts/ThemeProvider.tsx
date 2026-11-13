import { type ReactNode, useEffect, useState } from "react";
import { useMediaQuery } from "usehooks-ts";

import { type ResolvedTheme, type Theme, ThemeContext } from "./ThemeContext";

const STORAGE_KEY = "app-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<Theme>(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		return stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
	});

	const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
	const resolvedTheme: ResolvedTheme =
		theme === "system" ? (prefersDark ? "dark" : "light") : theme;

	const setTheme = (newTheme: Theme) => {
		setThemeState(newTheme);
		localStorage.setItem(STORAGE_KEY, newTheme);
	};

	useEffect(() => {
		document.documentElement.dataset.theme = resolvedTheme;
	}, [resolvedTheme]);

	return (
		<ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}
