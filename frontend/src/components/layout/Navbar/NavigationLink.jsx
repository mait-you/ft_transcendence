import { NavLink } from "react-router-dom";

const getNavigationLinkClasses = (isActive, mobile) => {
	if (mobile) {
		return [
			"rounded-md px-3 py-2 text-base font-medium transition-colors",
			isActive
				? "bg-primary-50 text-primary-600"
				: "text-surface-700 hover:bg-surface-100 hover:text-primary-500",
		].join(" ");
	}

	return [
		"relative py-1 text-sm font-medium transition-colors",
		isActive
			? "text-primary-600 after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-primary-600"
			: "text-surface-700 hover:text-primary-500",
	].join(" ");
};

const NavigationLink = ({ link, mobile = false, onClick }) => {
	return (
		<NavLink
			to={link.to}
			onClick={onClick}
			className={({ isActive }) =>
				getNavigationLinkClasses(isActive, mobile)
			}
		>
			{link.label}
		</NavLink>
	);
};

export default NavigationLink;
