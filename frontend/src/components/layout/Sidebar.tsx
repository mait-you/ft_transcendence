import { useAuth } from "@/hooks/auth/useAuth";
import { useState, type ReactNode } from "react";
import { NavLink, Link } from "react-router-dom";
import { Button, Avatar } from "../ui";
import { LuArrowLeft } from "react-icons/lu";
import { Separator, Tooltip } from "@heroui/react";

interface SidebarProps {
	links: { to: string; label: string; icon?: ReactNode }[];
}

const Sidebar = ({ links }: SidebarProps) => {
	const { user } = useAuth();
	const [isCollapsed, setIsCollapsed] = useState(false);
	const handleCollapse = () => {
		setIsCollapsed((prev) => !prev);
	};
	return (
		<aside
			className={`transition-[width] duration-200 overflow-x-hidden ${isCollapsed ? "w-20" : "w-64"} flex flex-col border-e border-default bg-surface p-4 sticky top-16 self-start h-[calc(100vh-8rem)] md:min-h-[calc(100vh-4rem)]`}
		>
			<Tooltip isDisabled={!isCollapsed} delay={0}>
				<Tooltip.Trigger className="w-full block">
					<Button
						variant="tertiary"
						size="sm"
						className={`text-secondary w-full ${isCollapsed ? "justify-center gap-0" : "justify-start gap-2"}`}
						onClick={handleCollapse}
					>
						<LuArrowLeft
							size={16}
							aria-hidden
							className={`transition-transform duration-300 ${
								isCollapsed ? "rotate-180" : "rotate-0"
							}`}
						/>

						<span
							className={`overflow-hidden whitespace-nowrap transition-all
							duration-200 ${isCollapsed ? "max-w-0 opacity-0" : "max-w-40 opacity-100"}`}
						>
							Collapse Sidebar
						</span>
					</Button>
				</Tooltip.Trigger>
				<Tooltip.Content
					offset={20}
					className="bg-neutral-bold text-white text-xs rounded-lg px-2.5 py-1.5"
					placement="end"
				>
					<p>Expand Sidebar</p>
				</Tooltip.Content>
			</Tooltip>
			<div className={`flex items-center gap-3 p-4 ${isCollapsed ? "justify-center" : ""}`}>
				<Avatar
					src={
						user?.avatar_url ||
						`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.display_name ?? "User")}`
					}
					name={user?.display_name}
					size="md"
					className="rounded-md"
				/>
				{!isCollapsed && (
					<div className="flex flex-col min-w-0">
						<span
							className="uppercase text-[10px] font-semibold tracking-wider
						text-secondary leading-none"
						>
							Workspace
						</span>
						<span
							className="text-sm font-semibold text-default capitalize
						truncate mt-1"
						>
							{user?.user_role?.toLowerCase() ?? "Guest"}
						</span>
					</div>
				)}
			</div>
			<Separator />
			<nav className="mt-4">
				<ul className="flex flex-col gap-1">
					{links.map((link) => (
						<li key={link.to}>
							<Tooltip isDisabled={!isCollapsed} delay={0}>
								<Tooltip.Trigger className="w-full block">
									<NavLink
										to={link.to}
										className={({ isActive }) =>
											isActive
												? `flex items-center ${isCollapsed ? "justify-center" : "gap-3"} rounded-lg px-3
											py-2 text-sm font-medium text-primary bg-primary-secondary
											transition-colors`
												: `flex items-center ${isCollapsed ? "justify-center" : "gap-3"} rounded-lg px-3
											py-2 text-sm font-medium text-secondary
											hover:bg-surface-hovered hover:text-default
											transition-colors`
										}
										end
									>
										{({ isActive }) => (
											<>
												<span
													className={`flex items-center justify-center rounded-md p-1.5
												transition-colors ${isActive ? "bg-primary text-white shadow-xs" : "text-secondary"}`}
												>
													{link.icon}
												</span>
												<span
													className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
														isCollapsed
															? "max-w-0 opacity-0"
															: "max-w-40 opacity-100"
													} font-medium text-sm ${isActive ? "text-primary" : ""}`}
												>
													{link.label}
												</span>
											</>
										)}
									</NavLink>
								</Tooltip.Trigger>
								<Tooltip.Content
									offset={20}
									className="bg-neutral-bold text-white text-xs rounded-lg px-2.5 py-1.5"
									placement="end"
								>
									<p>{link.label}</p>
								</Tooltip.Content>
							</Tooltip>
						</li>
					))}
				</ul>
			</nav>
			<div className="mt-auto pt-4">
				<Tooltip isDisabled={!isCollapsed} delay={0}>
					<Tooltip.Trigger className="w-full block">
						<Link to="/">
							<Button
								variant="ghost-soft"
								size="sm"
								className={`text-secondary w-full ${
									isCollapsed ? "justify-center gap-0" : "justify-start gap-2"
								}`}
							>
								<LuArrowLeft size={16} aria-hidden className="shrink-0" />
								<span
									className={`overflow-hidden whitespace-nowrap transition-all
								duration-200 ${isCollapsed ? "max-w-0 opacity-0" : "max-w-40 opacity-100"}`}
								>
									Back to Eventra
								</span>
							</Button>
						</Link>
					</Tooltip.Trigger>
					<Tooltip.Content
						offset={20}
						className="bg-neutral-bold text-white text-xs rounded-lg px-2.5 py-1.5"
						placement="end"
					>
						<p>Back to Eventra</p>
					</Tooltip.Content>
				</Tooltip>
			</div>
		</aside>
	);
};

export default Sidebar;
