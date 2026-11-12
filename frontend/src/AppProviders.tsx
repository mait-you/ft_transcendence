import { I18nProvider } from "@heroui/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "@/contexts/AuthProvider";

export const AppProviders = ({ children }: { children: ReactNode }) => {
	const { i18n } = useTranslation();

	return (
		<BrowserRouter>
			<I18nProvider locale={i18n.resolvedLanguage ?? "en"}>
				<AuthProvider>
					<ThemeProvider
						attribute="data-theme"
						storageKey="app-theme"
						defaultTheme="system"
					>
						{children}
					</ThemeProvider>
				</AuthProvider>
			</I18nProvider>
		</BrowserRouter>
	);
};
