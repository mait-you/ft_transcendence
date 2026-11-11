import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LuX } from "react-icons/lu";
import { Modal } from "@heroui/react";

import { Button, SearchField } from "@/components/ui";
import { useEvents } from "@/hooks";
import { ROUTES } from "@/constants";
import { formatDate } from "@/utils/formatDate";

interface EventSearchModalProps {
	open?: boolean;
	onClose?: () => void;
}

const EventSearchModal = ({ open = false, onClose }: EventSearchModalProps) => {
	const { t } = useTranslation();
	const { events, loading, error } = useEvents();
	const [prevOpen, setPrevOpen] = useState(open);
	const [searchTxt, setSearchTxt] = useState("");

	// Reset search text when closing the modal
	if (prevOpen !== open) {
		setPrevOpen(open);
		if (!open) setSearchTxt("");
	}

	const results = useMemo(() => {
		const normalized = searchTxt.trim().toLowerCase();

		if (!normalized) return [];

		return events.filter((event) => event.title.toLowerCase().includes(normalized));
	}, [events, searchTxt]);

	let message: string | null = null;

	switch (true) {
		case loading:
			message = t("home.events.loading");
			break;

		case Boolean(error):
			message = t("home.events.error");
			break;

		case events.length === 0:
			message = t("home.events.empty");
			break;

		case Boolean(searchTxt.trim()) && results.length === 0:
			message = t("events.search.noResults");
			break;
	}

	return (
		<Modal isOpen={open} onOpenChange={(isOpen) => !isOpen && onClose?.()}>
			<Modal.Backdrop>
				<Modal.Container placement="top" size="lg">
					<Modal.Dialog>
						<Modal.Body
							className={`flex items-center gap-3 px-3 py-2 ${
								results.length > 0 ? "border-b-thin border-default" : ""
							}`}
						>
							<SearchField
								value={searchTxt}
								onChange={setSearchTxt}
								placeholder={t("events.search.placeholder")}
								variant="secondary"
								className="flex-1"
								autoFocus
							/>

							<Button variant="secondary" size="sm" isIconOnly onPress={onClose}>
								<LuX className="size-4" />
							</Button>
						</Modal.Body>

						{results.length > 0 && (
							<Modal.Footer className="max-h-80 flex-col items-stretch overflow-y-auto p-2 scrollbar-hide">
								{results.map((event) => (
									<Link
										key={event.id}
										to={ROUTES.EVENT_DETAILS.replace(":id", event.id)}
										onClick={onClose}
										className="block rounded-md px-4 py-2 transition-colors hover:bg-surface-hovered"
									>
										<p className="font-medium text-default">{event.title}</p>
										<p className="text-sm text-secondary">
											{formatDate(event.start_date)} {" - "}
											{formatDate(event.end_date)}
										</p>
									</Link>
								))}
							</Modal.Footer>
						)}

						{message && (
							<div className="px-4 py-6 text-center">
								<p className="text-sm text-secondary">{message}</p>
							</div>
						)}
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
		</Modal>
	);
};

export default EventSearchModal;
