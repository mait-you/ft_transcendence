import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface PreferenceControlsProps {
	className?: string;
}

export const PreferenceControls = ({ className = "grid gap-3" }: PreferenceControlsProps = {}) => {
	return (
		<div className={className}>
			<LanguageSwitcher />
			<ThemeSwitcher />
		</div>
	);
};

export default PreferenceControls;
