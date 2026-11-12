import { useContext } from "react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";
import { useTranslation } from "react-i18next";

import { Tabs } from "@/components/ui";
import { ThemeContext } from "@/contexts/themeContext";

export const ThemeSwitcher = () => {
	const { t } = useTranslation();
	const context = useContext(ThemeContext);

	if (!context) return null;

	const { theme, setTheme } = context;

	const themes = [
		{
			id: "light",
			label: <LuSun size={16} />,
			ariaLabel: t("theme.light", { defaultValue: "Light" }),
		},
		{
			id: "dark",
			label: <LuMoon size={16} />,
			ariaLabel: t("theme.dark", { defaultValue: "Dark" }),
		},
		{
			id: "system",
			label: <LuMonitor size={16} />,
			ariaLabel: t("theme.system", { defaultValue: "System" }),
		},
	];

	return (
		<Tabs
			variant="secondary"
			size="sm"
			radius="full"
			items={themes}
			label={t("theme.label", { defaultValue: "Theme" })}
			selectedKey={theme}
			onSelectionChange={(key) => {
				if (key === "light" || key === "dark" || key === "system") {
					setTheme(key);
				}
			}}
			className="w-full"
		/>
	);
};
