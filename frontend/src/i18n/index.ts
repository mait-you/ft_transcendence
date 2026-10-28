import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import fr from "./locales/fr.json";
import ar from "./locales/ar.json";

const savedLanguage = localStorage.getItem("language");
const initialLanguage =
	savedLanguage && ["en", "fr", "ar"].includes(savedLanguage) ? savedLanguage : "en";

i18n.use(initReactI18next).init({
	resources: {
		en: { translation: en },
		fr: { translation: fr },
		ar: { translation: ar },
	},
	lng: initialLanguage,
	fallbackLng: "en",
	supportedLngs: ["en", "fr", "ar"],
	interpolation: { escapeValue: false },
});

export default i18n;
