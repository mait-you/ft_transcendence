import { type ReactNode, useEffect } from "react";
import { I18nProvider } from "@heroui/react";
import { useLocalStorage } from "usehooks-ts";

import i18n from "@/i18n";
import { type Language, LanguageContext } from "./LanguageContext";

const STORAGE_KEY = "app-lang";

const isLanguage = (value: string | null): value is Language =>
	value === "en" || value === "fr" || value === "ar";

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
	const [language, setLanguage] = useLocalStorage<Language>(
		STORAGE_KEY,
		() => {
			const browserLang = navigator.language.split("-")[0];
			return isLanguage(browserLang) ? browserLang : "en";
		},
		{
			serializer: (value) => value,
			deserializer: (value) => (isLanguage(value) ? value : "en"),
		},
	);

	useEffect(() => {
		void i18n.changeLanguage(language);

		document.documentElement.lang = language;
		document.documentElement.dir = i18n.dir(language);
	}, [language]);

	return (
		<LanguageContext.Provider value={{ language, setLanguage }}>
			<I18nProvider locale={language}>{children}</I18nProvider>
		</LanguageContext.Provider>
	);
};
