import type { Language } from "@/contexts/LanguageContext";

const formatDate = (date: string, lan: Language) => {
	const d = new Date(date);

	return {
		day: d.toLocaleDateString(lan, { day: "2-digit" }),
		month: d.toLocaleDateString(lan, { month: "short" }),
		year: d.toLocaleDateString(lan, { year: "numeric" }),
		hour: String(d.getHours()).padStart(2, "0"),
		minute: String(d.getMinutes()).padStart(2, "0"),
		time: d.toLocaleTimeString(lan, {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false,
		}),
	};
};

export { formatDate };
