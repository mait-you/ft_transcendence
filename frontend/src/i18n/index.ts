import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ar from "./locales/ar.json";
import en from "./locales/en.json";
import fr from "./locales/fr.json";

const defaultLang = "en";
const supportedLanguages = ["en", "fr", "ar"];

i18n.use(initReactI18next).init({
	resources: {
		en: { translation: en },
		fr: { translation: fr },
		ar: { translation: ar },
	},
	lng: defaultLang,
	fallbackLng: defaultLang,
	supportedLngs: supportedLanguages,
	nsSeparator: false,
	interpolation: { escapeValue: false },
});

export default i18n;
