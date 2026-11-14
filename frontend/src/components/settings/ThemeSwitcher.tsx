import { useTranslation } from "react-i18next";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";

import { Tabs } from "@/components/ui";
import { useTheme } from "@/hooks";

export const ThemeSwitcher = () => {
	const { t } = useTranslation();
	const { theme, setTheme } = useTheme();

	const themes = [
		{
			id: "light",
			label: <LuSun size={16} />,
			ariaLabel: t("ThemeSwitcher.light"),
		},
		{
			id: "dark",
			label: <LuMoon size={16} />,
			ariaLabel: t("ThemeSwitcher.dark"),
		},
		{
			id: "system",
			label: <LuMonitor size={16} />,
			ariaLabel: t("ThemeSwitcher.system"),
		},
	];

	return (
		<Tabs
			variant="secondary"
			size="sm"
			radius="full"
			items={themes}
			label={t("ThemeSwitcher.theme")}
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
