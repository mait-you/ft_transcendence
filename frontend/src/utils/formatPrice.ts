import type { Language } from "@/contexts/LanguageContext";
import i18n from "@/i18n";

const formatPrice = (price: string | number, lan: Language): string => {
	const numericPrice = Number(price);

	if (numericPrice === 0) {
		return i18n.t("FormatPrice.free");
	}

	const formattedAmount = numericPrice.toLocaleString(lan, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});

	return i18n.t("FormatPrice.currencyAmount", { amount: formattedAmount });
};

export default formatPrice;
