import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useEvents } from "@/hooks";
import { Link } from "react-router-dom";
import { LuSearch, LuX, LuEraser } from "react-icons/lu";

import { Modal, InputGroup } from "@heroui/react";
import { Button } from "@/components/ui";
import { ROUTES } from "@/constants";
import { formatDate } from "@/utils/formatDate";

import type { ChangeEvent } from "react";

interface EventSearchModalProps {
	open?: boolean;
	onClose?: () => void;
}

const EventSearchModal = ({ open = false, onClose }: EventSearchModalProps) => {
	const { t } = useTranslation();
	const { events, loading, error } = useEvents();
	const [prevOpen, setPrevOpen] = useState(open);
	const [searchTxt, setSearchTxt] = useState("");

	// Reset search text during render when closing to avoid stale queries on reopen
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
							<InputGroup variant="secondary" className="flex-1">
								<InputGroup.Prefix>
									<LuSearch className="size-4 text-icon-secondary" />
								</InputGroup.Prefix>
								<InputGroup.Input
									value={searchTxt}
									onChange={(event: ChangeEvent<HTMLInputElement>) =>
										setSearchTxt(event.target.value)
									}
									placeholder={t("events.search.placeholder")}
									autoFocus
								/>
								{searchTxt && (
									<InputGroup.Suffix>
										<button
											type="button"
											onClick={() => setSearchTxt("")}
											title={t("events.search.clear")}
											className="cursor-pointer text-icon-secondary hover:text-icon-primary"
										>
											<LuEraser className="size-4" />
										</button>
									</InputGroup.Suffix>
								)}
							</InputGroup>

							<Button variant="secondary" size="sm" isIconOnly onPress={onClose}>
								<LuX className="size-4" />
							</Button>
						</Modal.Body>

						{results.length > 0 && (
							<Modal.Footer className="max-h-80 overflow-y-auto scrollbar-hide p-2 flex-col items-stretch">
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
