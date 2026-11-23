import { type ReactNode, useEffect } from "react";
import { I18nProvider } from "@heroui/react";
import { useLocalStorage } from "usehooks-ts";

import { useAuth } from "@/hooks/auth/useAuth";
import i18n from "@/i18n";
import { type Language, LanguageContext } from "./LanguageContext";

const STORAGE_KEY = "app-lang";

const isLanguage = (value: string | null): value is Language =>
	value === "en" || value === "fr" || value === "ar";

const updateDocumentLanguage = (lang: Language) => {
	document.documentElement.lang = lang;
	document.documentElement.dir = i18n.dir(lang);
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
	const { user } = useAuth();
	const [language, setStoredLanguage] = useLocalStorage<Language>(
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

	updateDocumentLanguage(language);

	useEffect(() => {
		void i18n.changeLanguage(language);
	}, [language]);

	useEffect(() => {
		if (user?.user_lang) {
			updateDocumentLanguage(user.user_lang);
			setStoredLanguage(user.user_lang);
		}
	}, [user?.user_lang, setStoredLanguage]);

	const setLanguage = (lang: Language) => {
		updateDocumentLanguage(lang);
		setStoredLanguage(lang);
	};

	return (
		<LanguageContext.Provider value={{ language, setLanguage }}>
			<I18nProvider locale={language}>{children}</I18nProvider>
		</LanguageContext.Provider>
	);
};
