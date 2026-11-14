import type { ReactNode } from "react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { BrowserRouter } from "react-router-dom";
import { useMediaQuery } from "usehooks-ts";

import { AuthProvider } from "@/contexts/AuthProvider";
import { LanguageProvider } from "@/contexts/LanguageProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";

export const AppProviders = ({ children }: { children: ReactNode }) => {
	const isDesktop = useMediaQuery("(min-width: 768px)");

	return (
		<BrowserRouter>
			<LanguageProvider>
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
			</LanguageProvider>
		</BrowserRouter>
	);
};
