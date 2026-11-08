import { NavLink as RouterNavLink } from "react-router-dom";

import type { NavLinkProps as RouterNavLinkProps } from "react-router-dom";
import type { NavLinkItem } from "@/types";

const getNavigationLinkClasses = (isActive: boolean, mobile: boolean) => {
	if (mobile) {
		return [
			"rounded-md px-3 py-2 text-md font-medium transition-colors",
			isActive
				? "bg-primary-secondary text-primary"
				: "text-default hover:bg-surface-hovered hover:text-primary",
		].join(" ");
	}

	return [
		"relative py-1 text-sm font-medium transition-colors",
		isActive
			? "text-primary after:absolute after:-bottom-1 after:start-0 after:end-0 after:h-0.5 after:rounded-full after:bg-primary"
			: "text-default hover:text-primary",
	].join(" ");
};

interface NavLinkProps extends Omit<RouterNavLinkProps, "to" | "className"> {
	link: NavLinkItem;
	mobile?: boolean;
	className?: string;
}

const NavLink = ({ link, mobile = false, onClick, className = "", ...props }: NavLinkProps) => {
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
