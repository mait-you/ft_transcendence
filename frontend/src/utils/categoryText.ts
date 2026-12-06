import type { TFunction } from "i18next";

const CATEGORY_KEY_BY_NAME: Record<string, string> = {
	"Tech & Coding": "techCoding",
	"Gaming & Esports": "gamingEsports",
	"Music & Concerts": "musicConcerts",
	"Sports & Fitness": "sportsFitness",
	"Art & Culture": "artCulture",
	"Business & Startups": "businessStartups",
};

export const getCategoryName = (name: string, t: TFunction): string => {
	const key = CATEGORY_KEY_BY_NAME[name];
	if (!key) {
		return name;
	}
	return t(`Categories.${key}.name`, { defaultValue: name });
};

export const getCategoryDescription = (
	name: string,
	description: string | null | undefined,
	t: TFunction,
): string | null => {
	if (!description) {
		return null;
	}
	const key = CATEGORY_KEY_BY_NAME[name];
	if (!key) {
		return description;
	}
	return t(`Categories.${key}.description`, { defaultValue: description });
};
