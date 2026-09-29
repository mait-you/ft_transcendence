import { Link } from "react-router-dom";
import Button from "@/components/ui/Button/Button";

const NavigationAction = ({ item, mobile = false, onClick }) => {
	const Icon = item.icon;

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
				{Icon && <Icon size={16} />}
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
			<Icon size={mobile ? 18 : 20} />
			{mobile && item.label}
		</Button>
	);
};

export default NavigationAction;
