import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Description, Kbd, Label, ListBox, Modal, OverlayTriggerStateContext } from "@heroui/react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useTranslation } from "react-i18next";

import { Button, ResultsState, SearchField } from "@/components/ui";
import { EventDetailsModal } from "@/components/events/EventDetailsModal";
import { useEvents, useLanguage } from "@/hooks";
import { useEventSelection } from "@/hooks/events/useEventSelection";
import { formatDate } from "@/utils/formatDate";

export interface EventSearchModalProps {
	onClose?: () => void;
}

export const EventSearchModal = ({ onClose }: EventSearchModalProps = {}) => {
	const { t } = useTranslation();
	const { events, loading, error } = useEvents();
	const [searchTxt, setSearchTxt] = useState("");
	const [prevOpen, setPrevOpen] = useState(false);
	const {
		selectedId: selectedEventId,
		setSelectedId: setSelectedEventId,
		selectedEvent,
		isOpen: isDetailsOpen,
		setIsOpen: setIsDetailsOpen,
		onOpenChange: handleDetailsOpenChange,
	} = useEventSelection(events);
	const selectedEventIdRef = useRef<string | null>(null);
	const pendingDetailsOpenRef = useRef(false);
	const openDetailsFrameRef = useRef<number | null>(null);
	const { language } = useLanguage();

	const overlayState = useContext(OverlayTriggerStateContext);
	const isOpen = overlayState?.isOpen ?? false;

	// A pending "open details" frame must not fire once there is no selection
	// left, or the next selection would skip the close-before-open choreography.
	useEffect(() => {
		selectedEventIdRef.current = selectedEventId;
		if (selectedEventId === null) {
			pendingDetailsOpenRef.current = false;
			if (openDetailsFrameRef.current !== null) {
				window.cancelAnimationFrame(openDetailsFrameRef.current);
				openDetailsFrameRef.current = null;
			}
		}
	}, [selectedEventId]);

	useEffect(() => {
		return () => {
			if (openDetailsFrameRef.current !== null) {
				window.cancelAnimationFrame(openDetailsFrameRef.current);
			}
		};
	}, []);

	const handleSearchDialogRef = useCallback((node: HTMLDivElement | null) => {
		if (node === null && pendingDetailsOpenRef.current) {
			pendingDetailsOpenRef.current = false;
			if (openDetailsFrameRef.current !== null) {
				window.cancelAnimationFrame(openDetailsFrameRef.current);
			}
			// Pin the id this frame was scheduled for: the selection may change
			// before the frame runs, and a stale frame must not open details for
			// whatever is selected by then.
			const scheduledId = selectedEventIdRef.current;
			openDetailsFrameRef.current = window.requestAnimationFrame(() => {
				openDetailsFrameRef.current = null;
				if (scheduledId !== null && selectedEventIdRef.current === scheduledId) {
					setIsDetailsOpen(true);
				}
			});
		}
	}, []);

	// Reset search text when closing the modal
	if (prevOpen !== isOpen) {
		setPrevOpen(isOpen);
		if (!isOpen) {
			setSearchTxt("");
		}
	}

	const query = searchTxt.trim().toLowerCase();
	const hasQuery = query.length > 0;

	const filteredEvents = useMemo(
		() => (query ? events.filter((event) => event.title.toLowerCase().includes(query)) : []),
		[events, query],
	);

	const openEvent = (id: string, close?: () => void) => {
		const event = events.find((item) => item.id === id) ?? null;
		if (!event) {
			return;
		}
		// The scheduled frame below runs after the effect sync, so seed the ref
		// here to keep the guard correct even if the frame fires first.
		selectedEventIdRef.current = event.id;
		setSelectedEventId(event.id);
		// The query has served its purpose; drop it so the closing dialog no
		// longer lists results once the details modal takes over.
		setSearchTxt("");
		if (overlayState?.isOpen) {
			pendingDetailsOpenRef.current = true;
		} else {
			setIsDetailsOpen(true);
		}
		close?.();
		overlayState?.close();
		onClose?.();
	};

	return (
		<>
			<Modal.Backdrop variant="blur">
				<Modal.Container placement="top" size="md" className="pt-14">
					<Modal.Dialog className="rounded-lg p-2 text-start">
						{({ close }) => (
							<>
								<Modal.Header
									ref={handleSearchDialogRef}
									className="flex flex-row items-center gap-1"
								>
									<SearchField
										variant="ghost"
										value={searchTxt}
										onChange={setSearchTxt}
										placeholder={t("EventSearchModal.searchPlaceholder")}
										className="min-w-0 flex-1"
										autoFocus
									/>
									<Button
										type="button"
										size="sm"
										variant="ghost"
										onClick={() => {
											close();
											overlayState?.close();
											onClose?.();
										}}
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
											error={error ? { message: error } : null}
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
													selectionMode="none"
													onAction={(key) =>
														openEvent(String(key), close)
													}
													className="w-full px-4"
												>
													{filteredEvents.map((event) => {
														const start = formatDate(
															event.start_date,
															language,
														);
														const end = formatDate(
															event.end_date,
															language,
														);
														return (
															<ListBox.Item
																key={event.id}
																id={event.id}
																textValue={event.title}
																className="rounded-lg"
															>
																<div className="flex flex-col">
																	<Label className="font-medium text-default">
																		<bdi>{event.title}</bdi>
																	</Label>
																	<Description className="text-sm text-secondary">
																		<bdi>
																			{start.day}{" "}
																			{start.month},{" "}
																			{start.time}
																		</bdi>
																		{" – "}
																		<bdi>
																			{end.day} {end.month},{" "}
																			{end.time}
																		</bdi>
																	</Description>
																</div>
															</ListBox.Item>
														);
													})}
												</ListBox>
											</OverlayScrollbarsComponent>
										</ResultsState>
									</Modal.Body>
								)}
							</>
						)}
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
			<Modal
				isOpen={isDetailsOpen && selectedEvent !== null}
				onOpenChange={handleDetailsOpenChange}
			>
				{selectedEvent && <EventDetailsModal event={selectedEvent} />}
			</Modal>
		</>
	);
};

export default EventSearchModal;
