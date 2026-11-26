import { Button, SearchField } from "@/components/ui";
import { LuChevronDown } from "react-icons/lu";
import { Dropdown } from "@heroui/react";
import { useTranslation } from "react-i18next";

export type SortOption = "newest" | "date";

interface MyEventsToolbarProps {
	searchQuery: string;
	onSearchChange: (value: string) => void;
	sortBy: SortOption;
	onSortChange: (value: SortOption) => void;
}

export const MyEventsToolbar = ({
	searchQuery,
	onSearchChange,
	sortBy,
	onSortChange,
}: MyEventsToolbarProps) => {
	const { t } = useTranslation();

	return (
		<div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-6 rounded-xl border-thin border-default bg-surface-raised p-4 shadow-sm">
			{/* Search Input */}
			<SearchField
				aria-label={t("MyEventsToolbar.searchAria")}
				placeholder={t("MyEventsToolbar.searchPlaceholder")}
				value={searchQuery}
				onChange={(value) => {
					onSearchChange(value);
				}}
				variant="primary"
				fullWidth
				size="lg"
			/>

			{/* Sort Dropdown */}
			<div className="flex items-center gap-2">
				<span className="text-xs font-medium text-tertiary hidden sm:inline-block whitespace-nowrap">
					{t("MyEventsToolbar.sortBy")}
				</span>
				<Dropdown>
					<Button
						aria-label={t("MyEventsToolbar.sortAria")}
						variant="secondary"
						size="lg"
						className="inline-flex items-center justify-between gap-2 text-sm font-medium"
					>
						<span>
							{sortBy === "newest"
								? t("MyEventsToolbar.sortNewest")
								: t("MyEventsToolbar.sortDate")}
						</span>
						<LuChevronDown className="size-4 text-tertiary" aria-hidden="true" />
					</Button>

					<Dropdown.Popover className="min-w-44 rounded-xl border-thin border-default bg-surface-overlay p-1 shadow-raised">
						<Dropdown.Menu
							aria-label={t("MyEventsToolbar.sortMenuAria")}
							className="flex flex-col gap-0.5"
							onAction={(key) => {
								onSortChange(key as SortOption);
							}}
						>
							<Dropdown.Item
								id="newest"
								className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
							focus:bg-surface-hovered transition-colors"
							>
								{t("MyEventsToolbar.sortNewest")}
							</Dropdown.Item>
							<Dropdown.Item
								id="date"
								className="cursor-pointer rounded-lg px-3 py-2 text-sm text-default hover:bg-surface-hovered
							focus:bg-surface-hovered transition-colors"
							>
								{t("MyEventsToolbar.sortDate")}
							</Dropdown.Item>
						</Dropdown.Menu>
					</Dropdown.Popover>
				</Dropdown>
			</div>
		</div>
	);
};
