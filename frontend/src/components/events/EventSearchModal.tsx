import { useMemo, useState } from "react";
import { Description, Kbd, Label, ListBox, Modal } from "@heroui/react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { Button, ResultsState, SearchField } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useEvents, useLanguage } from "@/hooks";
import { formatDate } from "@/utils/formatDate";

interface EventSearchModalProps {
	open: boolean;
	onClose: () => void;
}

export const EventSearchModal = ({ open, onClose }: EventSearchModalProps) => {
	const { t } = useTranslation();
	const { events, loading, error } = useEvents();
	const [prevOpen, setPrevOpen] = useState(open);
	const [searchTxt, setSearchTxt] = useState("");
	const { language } = useLanguage();
	const navigate = useNavigate();

	// Reset search text when closing the modal
	if (prevOpen !== open) {
		setPrevOpen(open);
		if (!open) setSearchTxt("");
	}

	const query = searchTxt.trim().toLowerCase();
	const hasQuery = query.length > 0;

	const filteredEvents = useMemo(
		() => (query ? events.filter((event) => event.title.toLowerCase().includes(query)) : []),
		[events, query],
	);

	const openEvent = (id: string) => {
		onClose();
		navigate(ROUTES.EVENT_DETAILS.replace(":id", id));
	};

	return (
		<Modal>
			<Modal.Backdrop
				variant="blur"
				isOpen={open}
				onOpenChange={(isOpen) => {
					if (!isOpen) onClose();
				}}
			>
				<Modal.Container placement="top" size="md" className="pt-14">
					<Modal.Dialog className="p-2 rounded-lg">
						<Modal.Header className="flex flex-row items-center  gap-1">
							<SearchField
								variant="ghost"
								value={searchTxt}
								onChange={setSearchTxt}
								aria-label={t("EventSearchModal.searchPlaceholder")}
								placeholder={t("EventSearchModal.searchPlaceholder")}
								className="flex-1"
								autoFocus
							/>
							<Button
								type="button"
								size="sm"
								variant="ghost"
								onClick={onClose}
								aria-label={t("EventSearchModal.closeSearch")}
							>
								<Kbd>
									<Kbd.Content>Esc</Kbd.Content>
								</Kbd>
							</Button>
						</Modal.Header>

						{hasQuery && (
							<Modal.Body>
								<ResultsState
									loading={loading}
									error={
										error
											? { message: t("EventSearchModal.eventsError") }
											: null
									}
									isEmpty={filteredEvents.length === 0}
									emptyMessage={
										events.length === 0
											? t("EventSearchModal.eventsEmpty")
											: t("EventSearchModal.noResults")
									}
									layout="list"
									skeletonClassName="h-12 w-full"
								>
									<OverlayScrollbarsComponent className="max-h-84 w-full">
										<ListBox
											aria-label={t("EventSearchModal.searchPlaceholder")}
											selectionMode="none"
											onAction={(key) => openEvent(String(key))}
											className="w-full px-4"
										>
											{filteredEvents.map((event) => (
												<ListBox.Item
													key={event.id}
													id={event.id}
													textValue={event.title}
													className="rounded-lg"
												>
													<div className="flex flex-col">
														<Label className="font-medium text-default">
															{event.title}
														</Label>
														<Description className="text-sm text-secondary">
															{formatDate(event.start_date, language)}
															{" - "}
															{formatDate(event.end_date, language)}
														</Description>
													</div>
												</ListBox.Item>
											))}
										</ListBox>
									</OverlayScrollbarsComponent>
								</ResultsState>
							</Modal.Body>
						)}
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
		</Modal>
	);
};

export default EventSearchModal;
