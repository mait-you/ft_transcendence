import i18n from "@/i18n";

const formatPrice = (price: string | number): string => {
	const numericPrice = Number(price);

	if (numericPrice === 0) return i18n.t("events.card.free");

	const formattedAmount = numericPrice.toLocaleString(i18n.resolvedLanguage, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});

	return i18n.t("common.currencyAmount", { amount: formattedAmount });
};

export default formatPrice;
