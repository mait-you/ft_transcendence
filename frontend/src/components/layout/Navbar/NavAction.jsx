import { Link } from "react-router-dom";
import { Button, Avatar } from "@/components/ui";

const NavAction = ({ item, mobile = false, onClick }) => {
	const Icon = item.icon;

	if (item.id === "profile") {
		return (
			<Button
				as={Link}
				to={item.to}
				onClick={onClick}
				variant="secondary"
				size={mobile ? "md" : "sm"}
				iconOnly={!mobile}
				className={mobile ? "w-full justify-start" : "rounded-full ml-2"}
			>
				<Avatar name="Mohamed Ait Youssef" src="https://i.pravatar.cc/?img=12" size="sm" />
				{mobile && item.label}
			</Button>
		);
	}

	if (item.type === "link") {
		return (
			<Button
				as={Link}
				to={item.to}
				onClick={onClick}
				variant={item.variant === "primary" ? "primary" : "outline"}
				size={mobile ? "md" : "sm"}
				className={mobile ? "w-full" : ""}
			>
				{Icon && <Icon className="size-icon-sm" strokeWidth="var(--icon-stroke-width)" />}
				{item.label}
			</Button>
		);
	}

	return (
		<Button
			variant="secondary"
			size="md"
			iconOnly={!mobile}
			onClick={onClick}
			aria-label={item.label}
			title={item.label}
			className={mobile ? "w-full justify-start" : "rounded-full"}
		>
			<Icon
				className={mobile ? "size-icon-sm" : "size-icon-md"}
				strokeWidth="var(--icon-stroke-width)"
			/>
			{mobile && item.label}
		</Button>
	);
};

export default NavAction;
