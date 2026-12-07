import { useTranslation } from "react-i18next";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";

import { Tabs } from "@heroui/react";
import type { Theme } from "@/contexts/ThemeContext";
import { useTheme } from "@/hooks";

interface ThemeSwitcherProps {
	isDisabled?: boolean;
	onChange?: (theme: Theme) => void;
}

export const ThemeSwitcher = ({ isDisabled, onChange }: ThemeSwitcherProps) => {
	const { t } = useTranslation();
	const { theme, setTheme } = useTheme();

	const themes = [
		{
			id: "light",
			label: <LuSun className="size-4" />,
			ariaLabel: t("ThemeSwitcher.light"),
		},
		{
			id: "dark",
			label: <LuMoon className="size-4" />,
			ariaLabel: t("ThemeSwitcher.dark"),
		},
		{
			id: "system",
			label: <LuMonitor className="size-4" />,
			ariaLabel: t("ThemeSwitcher.system"),
		},
	];

	return (
		<Tabs
			selectedKey={theme}
			isDisabled={isDisabled}
			onSelectionChange={(key) => {
				if ((key === "light" || key === "dark" || key === "system") && key !== theme) {
					(onChange ?? setTheme)(key);
				}
			}}
			className="w-full"
		>
			<Tabs.ListContainer>
				<Tabs.List aria-label={t("ThemeSwitcher.theme")}>
					{themes.map(({ id, label, ariaLabel }) => (
						<Tabs.Tab
							key={id}
							id={id}
							className="min-w-max whitespace-nowrap h-6 px-2 text-xs"
							aria-label={ariaLabel}
						>
							{label}
							<Tabs.Indicator />
						</Tabs.Tab>
					))}
				</Tabs.List>
			</Tabs.ListContainer>
		</Tabs>
	);
};
