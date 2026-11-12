import { Badge, Alert } from "@/components/ui";
import { useTranslation } from "react-i18next";

// import { useState } from "react";
// import { Button } from "@/components/ui";
// import api from "@/services/api";
// import axios from "axios";

export const MyTickets = () => {
	const { t } = useTranslation();
	// const [testRes, setTestRes] = useState<string | null>(null);

	// just for test axios interceptors
	// const handleClick = async () => {
	// 	try {
	// 		const res = await Promise.all([
	// 			api.get("/api/users/me"),
	// 			api.get("/api/users/me"),
	// 			api.get("/api/users/me"),
	// 		]);
	// 		setTestRes(`${res.map((r) => `${r.status} Success`).join(", ")}`);
	// 		// const res = await api.get("/api/users/me");
	// 		// setTestRes(`${res.status} Success`);
	// 	} catch (err) {
	// 		if (axios.isAxiosError(err)) {
	// 			setTestRes(`${err.response?.status} ${err.response?.data?.message}`);
	// 		}
	// 	}
	// };

	// TODO: Fetch user's booked tickets from backend API
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
				<Badge>{t("tickets.badge")}</Badge>

				<h1 className="font-display text-3xl font-bold tracking-tight text-text-default md:text-5xl lg:text-6xl">
					{t("tickets.title")}
				</h1>

				<p className="max-w-md text-sm text-text-secondary md:text-base lg:text-lg">
					{t("tickets.description")}
				</p>
				{/* just for test axios interceptors */}
				{/* <Button onClick={handleClick}>Fetch me</Button>
				{testRes && <div>{testRes}</div>} */}
				<div className="max-w-md px-4">
					<Alert variant="neutral" title={t("tickets.empty.title")}>
						{t("tickets.empty.description")}
					</Alert>
				</div>
			</div>
		</div>
	);
};

export default MyTickets;
