import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ar from "./locales/ar.json";
import en from "./locales/en.json";
import fr from "./locales/fr.json";

const defaultLang = "en";
const supportedLanguages = ["en", "fr", "ar"];
const savedLanguage = localStorage.getItem("app-lang");
const browserLanguage = navigator.language.split("-")[0];

let initialLanguage = defaultLang;

if (savedLanguage && supportedLanguages.includes(savedLanguage)) {
	initialLanguage = savedLanguage;
} else if (browserLanguage && supportedLanguages.includes(browserLanguage)) {
	initialLanguage = browserLanguage;
}

i18n.use(initReactI18next).init({
	resources: {
		en: { translation: en },
		fr: { translation: fr },
		ar: { translation: ar },
	},
	lng: initialLanguage,
	fallbackLng: defaultLang,
	supportedLngs: supportedLanguages,
});

const updateDocumentLanguage = (language: string) => {
	document.documentElement.lang = language;
	document.documentElement.dir = i18n.dir(language);
};

updateDocumentLanguage(i18n.resolvedLanguage ?? defaultLang);

i18n.on("languageChanged", updateDocumentLanguage);

export default i18n;
