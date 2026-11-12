import { useTranslation } from "react-i18next";

export const Privacy = () => {
	const { t } = useTranslation();

	return (
		<div className="max-w-3xl mx-auto py-16 px-4">
			<h1
				className="font-display text-3xl font-bold
			text-default"
			>
				{t("legal.privacy.title")}
			</h1>
			<p className="mt-4 text-secondary">{t("legal.privacy.comingSoon")}</p>
		</div>
	);
};
