import { NavLink as RouterNavLink } from "react-router-dom";

const getNavigationLinkClasses = (isActive, mobile) => {
	if (mobile) {
		return [
			"rounded-md px-3 py-2 text-base font-medium transition-colors",
			isActive
				? "bg-bg-primary-subdued text-text-primary"
				: "text-text-default hover:bg-bg-secondary hover:text-text-primary",
		].join(" ");
	}

	return [
		"relative py-1 text-sm font-medium transition-colors",
		isActive
			? "text-text-primary after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-bg-primary"
			: "text-text-default hover:text-text-primary",
	].join(" ");
};

const NavLink = ({ link, mobile = false, onClick, className = "", ...props }) => {
	return (
		<RouterNavLink
			to={link.to}
			onClick={onClick}
			className={({ isActive }) =>
				`${getNavigationLinkClasses(isActive, mobile)} ${className}`.trim()
			}
			{...props}
		>
			{link.label}
		</RouterNavLink>
	);
};

export default NavLink;
