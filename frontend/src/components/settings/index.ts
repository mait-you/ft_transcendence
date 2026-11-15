import { createElement } from "react";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface PreferenceControlsProps {
	className?: string;
}

export const PreferenceControls = ({
	className = "flex flex-col gap-3",
}: PreferenceControlsProps = {}) => {
	return createElement(
		"div",
		{ className },
		createElement(LanguageSwitcher),
		createElement(ThemeSwitcher),
	);
};

export default PreferenceControls;

export * from "./LanguageSwitcher";
export * from "./ThemeSwitcher";
