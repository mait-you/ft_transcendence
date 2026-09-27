import { Link } from "react-router-dom";

const getLinkClasses = (variant, mobile) => {
	if (variant === "primary") {
		return mobile
			? "flex items-center justify-center gap-1.5 rounded-md bg-bg-primary px-3 py-2 font-medium text-text-on-primary hover:bg-bg-primary-hover"
			: "flex items-center gap-1.5 rounded-md bg-bg-primary px-3 py-1.5 text-sm font-medium text-text-on-primary shadow-card hover:bg-bg-primary-hover";
	}

	return mobile
		? "flex items-center gap-1.5 rounded-md px-3 py-2 text-text-default hover:text-text-primary"
		: "flex items-center gap-1.5 text-sm text-text-default hover:text-text-primary";
};

const getActionClasses = (mobile) => {
	return mobile
		? "flex items-center gap-2 rounded-md px-3 py-2 text-text-default hover:bg-bg-tertiary hover:text-text-primary"
		: "rounded-full p-2 text-text-secondary hover:bg-bg-tertiary hover:text-text-primary";
};

const NavigationAction = ({ item, mobile = false, onClick }) => {
	const Icon = item.icon;

	if (item.type === "link") {
		return (
			<Link to={item.to} onClick={onClick} className={getLinkClasses(item.variant, mobile)}>
				{Icon && <Icon size={16} />}
				{item.label}
			</Link>
		);
	}

	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={item.label}
			title={item.label}
			className={getActionClasses(mobile)}
		>
			<Icon size={mobile ? 18 : 20} />
			{mobile && item.label}
		</button>
	);
};

export default NavigationAction;
