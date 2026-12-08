import { createContext } from "react";

export type Language = "en" | "fr" | "ar";

export interface LanguageContextType {
	language: Language;
	setLanguage: (language: Language) => void;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);
