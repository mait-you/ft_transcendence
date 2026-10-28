import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
	const { i18n } = useTranslation();

	return (
		<select
			value={i18n.resolvedLanguage ?? "en"}
			onChange={(event) => void i18n.changeLanguage(event.target.value)}
			aria-label="Select language"
		>
			<option value="en">English</option>
			<option value="fr">Français</option>
			<option value="ar">العربية</option>
		</select>
	);
};

export default LanguageSwitcher;
