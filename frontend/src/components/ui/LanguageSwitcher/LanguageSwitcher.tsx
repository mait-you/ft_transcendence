import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
	const { i18n } = useTranslation();

	const handleLanguageChange = async (language: string) => {
		await i18n.changeLanguage(language);
		localStorage.setItem("language", language);
	};

	return (
		<select
			value={i18n.resolvedLanguage ?? "en"}
			onChange={(e) => void handleLanguageChange(e.target.value)}
			aria-label="Select language"
		>
			<option value="en">English</option>
			<option value="fr">Français</option>
			<option value="ar">العربية</option>
		</select>
	);
};

export default LanguageSwitcher;
