import { type ReactNode, useEffect } from "react";
import { useLocalStorage, useMediaQuery } from "usehooks-ts";

import { type ResolvedTheme, type Theme, ThemeContext } from "./ThemeContext";

const STORAGE_KEY = "app-theme";

const isTheme = (value: string): value is Theme =>
	value === "light" || value === "dark" || value === "system";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
	const [theme, setTheme] = useLocalStorage<Theme>(STORAGE_KEY, "system", {
		serializer: (value) => value,
		deserializer: (value) => (isTheme(value) ? value : "system"),
	});

	const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");

	const resolvedTheme: ResolvedTheme =
		theme === "system" ? (prefersDark ? "dark" : "light") : theme;

	useEffect(() => {
		document.documentElement.dataset.theme = resolvedTheme;
	}, [resolvedTheme]);

	return (
		<ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};
