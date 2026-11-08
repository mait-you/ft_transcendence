import { Link } from "react-router-dom";
import { Button, Avatar } from "@/components/ui";

import type { NavActionItem } from "@/types";

interface NavActionProps {
	item: NavActionItem;
	mobile?: boolean;
	onClick?: () => void;
}

const NavAction = ({ item, mobile = false, onClick }: NavActionProps) => {
	if (item.type === "link" && item.id === "profile") {
		return (
			<Link
				to={item.to}
				onClick={onClick}
				className={`inline-flex items-center rounded-full text-secondary transition-colors hover:bg-neutral-secondary-hovered active:bg-neutral-secondary-pressed ${
					mobile ? "w-full gap-2 p-2 justify-start rounded-md text-md" : "ms-2 p-1"
				}`}
			>
				{/* TODO: Replace hardcoded user name and avatar with authenticated user profile data */}
				<Avatar name="Mohamed Ait Youssef" src="https://i.pravatar.cc/?img=12" size="sm" />
				{mobile && item.label}
			</Link>
		);
	}

	if (item.type === "link") {
		const isPrimary = item.variant === "primary";
		const variantClasses = isPrimary
			? "bg-primary text-on-bold hover:bg-primary-hovered active:bg-primary-pressed"
			: "border-thin border-primary text-primary hover:bg-primary-secondary active:bg-primary-secondary-hovered";

		const sizeClasses = mobile ? "h-10 px-4 text-md w-full" : "h-8 px-3 text-sm";

		return (
			<Link
				to={item.to}
				onClick={onClick}
				className={`relative inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors ${variantClasses} ${sizeClasses}`}
			>
				{item.icon && <item.icon className="size-4" />}
				{item.label}
			</Link>
		);
	}

	return (
		<Button
			variant="secondary"
			size="md"
			iconOnly={!mobile}
			onClick={onClick}
			title={item.label}
			className={mobile ? "w-full justify-start" : ""}
		>
			<item.icon className={mobile ? "size-4" : "size-5"} />
			{mobile && item.label}
		</Button>
	);
};

export default NavAction;
