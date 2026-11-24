import type { ReactNode } from "react";
import { Toast } from "@heroui/react";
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
			<AuthProvider>
				<LanguageProvider>
					<ThemeProvider>
						<Toast.Provider placement="bottom end" />
						<OverlayScrollbarsComponent
							className="h-dvh"
							options={{
								scrollbars: { visibility: isDesktop ? "auto" : "hidden" },
							}}
						>
							{children}
						</OverlayScrollbarsComponent>
					</ThemeProvider>
				</LanguageProvider>
			</AuthProvider>
		</BrowserRouter>
	);
};
