import type { Language } from "@/contexts/LanguageContext";

const formatDate = (date: string, lan: Language): string => {
	return new Date(date).toLocaleString(lan, {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
	});
};

const formatDateShort = (date: string, lan: Language): string => {
	return new Date(date).toLocaleString(lan, {
		year: "numeric",
		month: "numeric",
		day: "numeric",
	});
};

export { formatDate, formatDateShort };
