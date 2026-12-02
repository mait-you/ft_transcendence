import { Toast } from "@heroui/react";

import { useLanguage } from "@/hooks";

export const NotificationToastRegion = () => {
	const { language } = useLanguage();

	return <Toast.Provider placement={language === "ar" ? "bottom start" : "bottom end"} />;
};
