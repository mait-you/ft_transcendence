import type { ReactNode } from "react";
import { Toast } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { BrowserRouter } from "react-router-dom";
import { useMediaQuery } from "usehooks-ts";

import { AuthProvider } from "@/contexts/AuthProvider";
import { LanguageProvider } from "@/contexts/LanguageProvider";
import { NotificationsProvider } from "@/contexts/NotificationsProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: { retry: false, refetchOnWindowFocus: false },
	},
});

export const AppProviders = ({ children }: { children: ReactNode }) => {
	const isDesktop = useMediaQuery("(min-width: 768px)");

	return (
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<AuthProvider>
					<NotificationsProvider>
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
					</NotificationsProvider>
				</AuthProvider>
			</BrowserRouter>
		</QueryClientProvider>
	);
};
