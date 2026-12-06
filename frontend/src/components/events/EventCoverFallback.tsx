import { LuCalendar } from "react-icons/lu";

interface EventCoverFallbackProps {
	category: string;
	className?: string;
}

export const EventCoverFallback = ({ category, className = "" }: EventCoverFallbackProps) => (
	<div
		className={`flex flex-col items-center justify-center gap-2 bg-surface-sunken px-3 text-center text-tertiary ${className}`}
	>
		<LuCalendar className="size-6 shrink-0 opacity-60" aria-hidden="true" />
		<span className="wrap-anywhere text-sm font-medium">
			<bdi>{category}</bdi>
		</span>
	</div>
);
