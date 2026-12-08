import { useTranslation } from "react-i18next";

import { EventFilterBar } from "@/components/events/EventFilterBar";
import { SearchField } from "@/components/ui";
import type { EventFilterState } from "@/hooks";
import { MAX_FILTER_TEXT_LENGTH } from "@/hooks/events/useEventFilters";

export interface HomeSearchProps {
	state: EventFilterState;
	onChange: <K extends keyof EventFilterState>(key: K, value: EventFilterState[K]) => void;
	onClear: () => void;
}

export const HomeSearch = ({ state, onChange, onClear }: HomeSearchProps) => {
	const { t } = useTranslation();

	return (
		<div className="flex w-full flex-col gap-3">
			<SearchField
				variant="secondary"
				size="lg"
				maxLength={MAX_FILTER_TEXT_LENGTH}
				value={state.q}
				onChange={(query) => onChange("q", query)}
				placeholder={t("Home.searchPlaceholder")}
			/>
			<EventFilterBar state={state} onChange={onChange} onClear={onClear} />
		</div>
	);
};

export default HomeSearch;
