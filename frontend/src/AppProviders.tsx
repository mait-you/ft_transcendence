import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { BrowserRouter } from "react-router-dom";
import { useMediaQuery } from "usehooks-ts";

import { AuthProvider } from "@/contexts/AuthProvider";
import { NotificationToastRegion } from "@/components/notifications";
import { LanguageProvider } from "@/contexts/LanguageProvider";
import { NotificationProvider } from "@/contexts/NotificationProvider";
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
					<NotificationProvider>
						<LanguageProvider>
							<ThemeProvider>
								<NotificationToastRegion />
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
					</NotificationProvider>
				</AuthProvider>
			</BrowserRouter>
		</QueryClientProvider>
	);
};
