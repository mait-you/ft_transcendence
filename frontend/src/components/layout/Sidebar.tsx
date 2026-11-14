import { useAuth } from "@/hooks/auth/useAuth";
import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
	links: { to: string; label: string; icon?: ReactNode }[];
}

const Sidebar = ({ links }: SidebarProps) => {
	const { user } = useAuth();

	return (
		<aside className="w-64 border-e border-default bg-surface p-4">
			<h5 className=" text-default">{user?.user_role}</h5>

			<nav className="mt-4">
				<ul className="flex flex-col gap-1">
					{links.map((link) => (
						<li key={link.to}>
							<NavLink
								to={link.to}
								className={({ isActive }) =>
									isActive
										? `flex items-center gap-3 rounded-lg px-3
									py-2 text-sm font-medium text-primary
									transition-colors active`
										: `flex items-center gap-3 rounded-lg px-3
									py-2 text-sm font-medium text-secondary
									hover:bg-surface-hovered hover:text-default
									transition-colors`
								}
							>
								{link.icon}
								<span>{link.label}</span>
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</aside>
	);
};

export default Sidebar;
