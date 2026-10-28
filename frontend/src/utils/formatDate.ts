import i18n from "@/i18n";

const formatDate = (date: string): string => {
	return new Date(date).toLocaleString(i18n.resolvedLanguage, {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
	});
};

const formatDateShort = (date: string): string => {
	return new Date(date).toLocaleString(i18n.resolvedLanguage, {
		year: "numeric",
		month: "numeric",
		day: "numeric",
	});
};

export { formatDate, formatDateShort };
