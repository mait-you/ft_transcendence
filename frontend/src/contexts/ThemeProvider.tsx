import { useEffect, useState, type ReactNode } from "react";

import { ThemeContext, type Theme } from "./themeContext";

const getInitialTheme = (): Theme => {
	const savedTheme = localStorage.getItem("app-theme");

	if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
		return savedTheme;
	}

	return "system";
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
	const [theme, setTheme] = useState<Theme>(getInitialTheme);

	useEffect(() => {
		localStorage.setItem("app-theme", theme);

		const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

		const applyTheme = () => {
			const resolvedTheme =
				theme === "system" ? (systemTheme.matches ? "dark" : "light") : theme;

			document.documentElement.dataset.theme = resolvedTheme;
		};

		applyTheme();

		if (theme === "system") {
			systemTheme.addEventListener("change", applyTheme);
			return () => systemTheme.removeEventListener("change", applyTheme);
		}
	}, [theme]);

	return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};
