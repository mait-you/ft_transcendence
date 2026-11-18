import { Button, SearchField } from "@/components/ui";
import { LuPlus, LuChevronDown } from "react-icons/lu";
import { Dropdown } from "@heroui/react";

export const MyEvents = () => {
	return (
		<>
			{/* 1- header */}
			<div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-7 mb-8">
				<div>
					<span className="text-xs font-medium text-primary uppercase tracking-wider">
						Organizer workspace
					</span>
					<h1 className="font-display my-2 text-xl font-bold tracking-tight text-default md:text-3xl lg:text-4xl">
						My Events
					</h1>
					<p className="text-tertiary">
						Create, review, and manage every stage of your events.
					</p>
				</div>
				<Button variant="primary" size="md" className="">
					<LuPlus className="size-4" />
					Create Event
				</Button>
			</div>
			{/* 2- a box od a search an and dropdown to filter by most recent or event start date i wil doo it later after i finish the page */}
			<div
				className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border-thin
    border-default bg-surface-raised p-4 shadow-sm"
			>
				{/* Search Input */}
				<div className="w-full sm:max-w-md">
					<SearchField
						aria-label="Search events"
						placeholder="Search events by title"
						// value={searchQuery}
						// onChange={setSearchQuery}
						variant="primary"
						radius="lg"
						className="flex-1"
					/>
				</div>

				{/* Sort Dropdown */}
				<div className="flex items-center justify-end gap-2">
					<span className="text-xs font-medium text-tertiary hidden sm:inline-block">
						Sort by:
					</span>
					<Dropdown>
						<Button
							aria-label="Sort"
							variant="secondary"
							size="md"
							className="inline-flex items-center justify-between gap-2 text-sm font-medium"
						>
							<span>Most Recent</span>
							<LuChevronDown className="size-4 text-tertiary" />
						</Button>

						<Dropdown.Popover className="min-w-44 rounded-xl border-thin border-default bg-surface-overlay p-1 shadow-raised">
							<Dropdown.Menu
								aria-label="Sort options"
								className="flex flex-col gap-0.5"
							>
								<Dropdown.Item
									id="newest"
									className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
                            focus:bg-surface-hovered transition-colors"
								>
									Most Recent
								</Dropdown.Item>
								<Dropdown.Item
									id="date"
									className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
                            focus:bg-surface-hovered transition-colors"
								>
									Event Date
								</Dropdown.Item>
							</Dropdown.Menu>
						</Dropdown.Popover>
					</Dropdown>
				</div>
			</div>
			{/* 3- Tabs */}
			{/* 4- ResultsState (handles loading skeletons & empty state)*/}
			{/* 5-  Table*/}
			{/* 6- pagination */}
		</>
	);
};

export default MyEvents;
