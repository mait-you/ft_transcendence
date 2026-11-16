import { useTranslation } from "react-i18next";

import { Alert, Chip } from "@/components/ui";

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
				<Chip>{t("MyTickets.badge")}</Chip>

				<h1 className="font-display text-3xl font-bold tracking-tight text-default md:text-5xl lg:text-6xl">
					{t("MyTickets.title")}
				</h1>

				<p className="max-w-md text-sm text-secondary md:text-md lg:text-lg">
					{t("MyTickets.description")}
				</p>
				{/* just for test axios interceptors */}
				{/* <Button onClick={handleClick}>Fetch me</Button>
				{testRes && <div>{testRes}</div>} */}
				<div className="max-w-md px-4">
					<Alert variant="secondary" title={t("MyTickets.emptyTitle")}>
						{t("MyTickets.emptyDescription")}
					</Alert>
				</div>
			</div>
		</div>
	);
};

export default MyTickets;
