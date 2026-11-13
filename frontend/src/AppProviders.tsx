import { I18nProvider } from "@heroui/react";
import { ThemeProvider } from "next-themes";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useTranslation } from "react-i18next";
import { BrowserRouter } from "react-router-dom";
import { useMediaQuery } from "usehooks-ts";
import type { ReactNode } from "react";

import { AuthProvider } from "@/contexts/AuthProvider";

export const AppProviders = ({ children }: { children: ReactNode }) => {
	const { i18n } = useTranslation();
	const isDesktop = useMediaQuery("(min-width: 768px)");

	return (
		<BrowserRouter>
			<I18nProvider locale={i18n.resolvedLanguage ?? "en"}>
				<AuthProvider>
					<ThemeProvider
						attribute="data-theme"
						storageKey="app-theme"
						defaultTheme="system"
					>
						<OverlayScrollbarsComponent
							className="h-dvh"
							options={{
								scrollbars: { visibility: isDesktop ? "auto" : "hidden" },
							}}
						>
							{children}
						</OverlayScrollbarsComponent>
					</ThemeProvider>
				</AuthProvider>
			</I18nProvider>
		</BrowserRouter>
	);
};
