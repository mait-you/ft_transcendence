import type { ReactNode } from "react";
import { I18nProvider } from "@heroui/react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useTranslation } from "react-i18next";
import { BrowserRouter } from "react-router-dom";
import { useMediaQuery } from "usehooks-ts";

import { AuthProvider } from "@/contexts/AuthProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";

export const AppProviders = ({ children }: { children: ReactNode }) => {
	const { i18n } = useTranslation();
	const isDesktop = useMediaQuery("(min-width: 768px)");

	return (
		<BrowserRouter>
			<I18nProvider locale={i18n.resolvedLanguage ?? "en"}>
				<AuthProvider>
					<ThemeProvider>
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
