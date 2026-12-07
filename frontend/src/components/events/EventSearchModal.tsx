import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { useDebounceValue } from "usehooks-ts";
import { Description, Kbd, Label, ListBox, Modal, OverlayTriggerStateContext } from "@heroui/react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useTranslation } from "react-i18next";

import { Button, ResultsState, SearchField } from "@/components/ui";
import { EventDetailsModal } from "@/components/events/EventDetailsModal";
import { useEventPage, useLanguage } from "@/hooks";
import type { Event } from "@/types";
import { formatDate } from "@/utils/formatDate";

export interface EventSearchModalProps {
	onClose?: () => void;
}

export const EventSearchModal = ({ onClose }: EventSearchModalProps = {}) => {
	const { t } = useTranslation();
	const [searchTxt, setSearchTxt] = useState("");
	const [debouncedQuery, setDebouncedQuery] = useDebounceValue(searchTxt.trim(), 300);
	const [prevOpen, setPrevOpen] = useState(false);
	const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
	const [isDetailsOpen, setIsDetailsOpen] = useState(false);
	const [hasSettledQuery, setHasSettledQuery] = useState(false);
	const selectedEventId = selectedEvent?.id ?? null;
	const handleDetailsOpenChange = (open: boolean) => {
		setIsDetailsOpen(open);
		if (!open) {
			setSelectedEvent(null);
		}
	};
	const selectedEventIdRef = useRef<string | null>(null);
	const pendingDetailsOpenRef = useRef(false);
	const openDetailsFrameRef = useRef<number | null>(null);
	const { language } = useLanguage();

	const overlayState = useContext(OverlayTriggerStateContext);
	const isOpen = overlayState?.isOpen ?? false;
	const hasQuery = debouncedQuery.length > 0;
	// Keep previous results only while refining a non-empty search in the same open
	// session, never for the first query after opening or returning from idle.
	const keepPreviousResults = isOpen && hasQuery && hasSettledQuery;

	const { events, loading, error, refetch } = useEventPage(
		hasQuery ? { q: debouncedQuery } : {},
		1,
		20,
		{ enabled: isOpen && hasQuery, keepPreviousData: keepPreviousResults },
	);

	// Arm keep-previous only once the current query settles, so its first fetch always
	// renders the skeleton. Disarm when the modal closes or the query returns to idle.
	if (isOpen && hasQuery) {
		if (!loading && !error && !hasSettledQuery) {
			setHasSettledQuery(true);
		}
	} else if (hasSettledQuery) {
		setHasSettledQuery(false);
	}

	// Flush the debounced query when the modal closes so the next session starts clean.
	useEffect(() => {
		if (!isOpen) {
			setDebouncedQuery("");
			setDebouncedQuery.flush();
		}
	}, [isOpen, setDebouncedQuery]);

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
			setHasSettledQuery(false);
		}
	}

	const formatRangeDate = (date: string) => {
		const formatted = formatDate(date, language);
		return `${formatted.day} ${formatted.month}, ${formatted.time}`;
	};

	const openEvent = (id: string, close?: () => void) => {
		const event = events.find((item) => item.id === id) ?? null;
		if (!event) {
			return;
		}
		// The scheduled frame below runs after the effect sync, so seed the ref
		// here to keep the guard correct even if the frame fires first.
		selectedEventIdRef.current = event.id;
		setSelectedEvent(event);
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
					<Modal.Dialog
						aria-label={t("EventSearchModal.dialogLabel")}
						className="rounded-lg p-2 text-start"
					>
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
										aria-label={t("EventSearchModal.closeLabel")}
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

								<Modal.Body>
									{hasQuery ? (
										<ResultsState
											loading={loading}
											error={error ? { message: error } : null}
											isEmpty={events.length === 0}
											emptyMessage={t("EventSearchModal.noResults")}
											layout="list"
											skeletonClassName="h-12 w-full"
											onRetry={refetch}
										>
											<OverlayScrollbarsComponent className="max-h-84 w-full">
												<ListBox
													aria-label={t("EventSearchModal.resultsLabel")}
													selectionMode="none"
													onAction={(key) =>
														openEvent(String(key), close)
													}
													className="w-full px-4"
												>
													{events.map((event) => (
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
																		{t(
																			"EventSearchModal.dateRange",
																			{
																				start: formatRangeDate(
																					event.start_date,
																				),
																				end: formatRangeDate(
																					event.end_date,
																				),
																			},
																		)}
																	</bdi>
																</Description>
															</div>
														</ListBox.Item>
													))}
												</ListBox>
											</OverlayScrollbarsComponent>
										</ResultsState>
									) : (
										<p className="px-4 py-8 text-sm text-secondary">
											{t("EventSearchModal.idleHint")}
										</p>
									)}
								</Modal.Body>
							</>
						)}
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
			{selectedEvent && (
				<EventDetailsModal
					event={selectedEvent}
					isOpen={isDetailsOpen}
					onOpenChange={handleDetailsOpenChange}
				/>
			)}
		</>
	);
};

export default EventSearchModal;
