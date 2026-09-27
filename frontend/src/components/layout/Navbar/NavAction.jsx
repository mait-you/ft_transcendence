import { Link } from "react-router-dom";

const getLinkClasses = (variant, mobile) => {
	if (variant === "primary") {
		return mobile
			? "flex items-center justify-center gap-1.5 rounded-md bg-primary-500 px-3 py-2 font-medium text-white hover:bg-primary-600"
			: "flex items-center gap-1.5 rounded-md bg-primary-500 px-3 py-1.5 text-sm font-medium text-white shadow-card hover:bg-primary-600";
	}

	return mobile
		? "flex items-center gap-1.5 rounded-md px-3 py-2 text-surface-700 hover:text-primary-500"
		: "flex items-center gap-1.5 text-sm text-surface-700 hover:text-primary-500";
};

const getActionClasses = (mobile) => {
	return mobile
		? "flex items-center gap-2 rounded-md px-3 py-2 text-surface-700 hover:bg-surface-100 hover:text-primary-500"
		: "rounded-full p-2 text-surface-600 hover:bg-surface-100 hover:text-primary-500";
};

const NavigationAction = ({ item, mobile = false, onClick }) => {
	const Icon = item.icon;

	if (item.type === "link") {
		return (
			<Link
				to={item.to}
				onClick={onClick}
				className={getLinkClasses(item.variant, mobile)}
			>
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
