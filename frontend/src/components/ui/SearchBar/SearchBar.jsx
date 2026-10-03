import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LuSearch, LuX, LuEraser } from "react-icons/lu";

import { Button, Input, Modal } from "@/components/ui";

import Events from "@/data/events";
import formatDate from "@/utils/formatDate";

const searchEvents = (searchTxt) => {
	const normalized = searchTxt.trim().toLowerCase();

	if (!normalized) return [];

	return Events.filter((event) => event.title.toLowerCase().includes(normalized));
};

const SearchBar = ({ isOpen, onClose }) => {
	const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
	const [searchTxt, setSearchTxt] = useState("");

	if (prevIsOpen !== isOpen) {
		setPrevIsOpen(isOpen);
		if (!isOpen) {
			setSearchTxt("");
		}
	}

	const results = useMemo(() => searchEvents(searchTxt), [searchTxt]);

	return (
		<Modal
			open={isOpen}
			onClose={onClose}
			size="lg"
			position="topCenter"
			className="rounded-xl"
		>
			<Modal.Body
				className={`flex items-center gap-3 border-border-default px-2 py-2
					${results.length > 0 && "border-b"}`}
			>
				<Input
					variant="secondary"
					size="sm"
					value={searchTxt}
					onChange={(event) => setSearchTxt(event.target.value)}
					placeholder="Search events..."
					leftIcon={<LuSearch size={18} />}
					autoFocus
				/>

				{searchTxt && (
					<Button
						variant="link"
						size="sm"
						iconOnly
						onClick={() => setSearchTxt("")}
						aria-label="Clear search"
					>
						<LuEraser size={16} strokeWidth="var(--icon-stroke-width)" />
					</Button>
				)}

				<Button variant="secondary" size="md" iconOnly onClick={onClose} aria-label="Close search">
					<LuX size={20} strokeWidth="var(--icon-stroke-width)" />
				</Button>
			</Modal.Body>

			{results.length > 0 && (
				<Modal.Footer className="max-h-80 overflow-y-auto scrollbar-hide p-2">
					{results.map((event) => (
						<Link
							key={event.id}
							to={`/events/${event.id}`}
							onClick={onClose}
							className="block rounded-md px-4 py-2 transition-colors hover:bg-bg-secondary"
						>
							<p className="font-medium text-text-default">{event.title}</p>

							<p className="text-sm text-text-secondary">{formatDate(event.event_date)}</p>
						</Link>
					))}
				</Modal.Footer>
			)}

			{searchTxt.trim() && results.length === 0 && (
				<div className="px-4 py-6 text-center">
					<p className="text-sm text-text-secondary">No events found.</p>
				</div>
			)}
		</Modal>
	);
};

export default SearchBar;
