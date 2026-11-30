import { Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuLayoutGrid, LuTag } from "react-icons/lu";

import type { Category } from "@/types";

interface HomeCategoriesProps {
	categories: Category[];
	loading: boolean;
	selectedId?: string;
	onSelect: (id?: string) => void;
}

const tints = [
	"bg-primary-secondary text-primary",
	"bg-success-secondary text-success",
	"bg-highlight-secondary text-highlight",
	"bg-warning-secondary text-warning",
];

export const HomeCategories = ({
	categories,
	loading,
	selectedId,
	onSelect,
}: HomeCategoriesProps) => {
	const { t } = useTranslation();

	if (!loading && categories.length === 0) {
		return null;
	}

	const items = [
		{ id: undefined, name: t("EventFilters.allCategories"), desc: null },
		...categories.map((c) => ({ id: c.id, name: c.categorie_name, desc: c.categorie_desc })),
	];

	return (
		<section className="flex flex-col gap-4 text-start">
			<h2 className="font-display text-2xl font-bold text-default md:text-3xl">
				{t("EventFilters.category")}
			</h2>

			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
				{loading
					? Array.from({ length: 4 }, (_, i) => (
							<Skeleton key={i} className="h-20 rounded-2xl" />
						))
					: items.map((item, index) => {
							const selected = item.id === selectedId;
							const Icon = item.id ? LuTag : LuLayoutGrid;

							return (
								<button
									key={item.id ?? "all"}
									type="button"
									aria-pressed={selected}
									onClick={() => onSelect(item.id)}
									className={`flex min-h-20 items-center gap-3 rounded-2xl border p-3 text-start transition-all hover:-translate-y-0.5 hover:shadow-raised focus-visible:ring-2 focus-visible:ring-focused ${
										selected
											? "border-primary bg-primary-secondary shadow-raised"
											: "border-secondary bg-surface-raised"
									}`}
								>
									<span
										className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tints[index % tints.length]}`}
									>
										<Icon className="size-5" />
									</span>
									<span className="flex min-w-0 flex-col">
										<span className="truncate text-sm font-semibold text-default">
											{item.name}
										</span>
										{item.desc && (
											<span className="line-clamp-1 text-xs text-secondary">
												{item.desc}
											</span>
										)}
									</span>
								</button>
							);
						})}
			</div>
		</section>
	);
};

export default HomeCategories;
