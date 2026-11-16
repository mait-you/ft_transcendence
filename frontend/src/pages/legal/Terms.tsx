import { useTranslation } from "react-i18next";

export const Terms = () => {
	const { t } = useTranslation();

	return (
		<div className="max-w-3xl mx-auto py-16 px-4">
			<h1
				className="font-display text-3xl font-bold
			text-default"
			>
				{t("Terms.title")}
			</h1>
			<p className="mt-4 text-secondary">{t("Terms.comingSoon")}</p>
		</div>
	);
};

export default Terms;
