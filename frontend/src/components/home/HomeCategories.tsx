import { useTranslation } from "react-i18next";
import { LuLayoutGrid, LuTag } from "react-icons/lu";

import { ResultsState } from "@/components/ui";
import { useCategories } from "@/hooks";

export interface HomeCategoriesProps {
	selectedId?: string;
	onSelect: (categoryId?: string) => void;
}

const iconTints = [
	"bg-primary-secondary text-primary",
	"bg-highlight-secondary text-highlight",
	"bg-success-secondary text-success",
	"bg-warning-secondary text-warning",
];

export const HomeCategories = ({ selectedId, onSelect }: HomeCategoriesProps) => {
	const { t } = useTranslation();
	const { categories, loading, error, refetch } = useCategories();

	const items = [
		{
			id: undefined,
			name: t("HomeCategories.allCategories"),
			desc: t("HomeCategories.allDescription"),
		},
		...categories.map((category) => ({
			id: category.id,
			name: category.categorie_name,
			desc: category.categorie_desc,
		})),
	];

	return (
		<section className="flex flex-col gap-4 text-start">
			<h2 className="font-display text-2xl font-bold text-default md:text-3xl">
				{t("HomeCategories.title")}
			</h2>

			<ResultsState
				loading={loading}
				error={error ? { message: error } : null}
				isEmpty={categories.length === 0}
				emptyMessage={t("HomeCategories.empty")}
				layout="grid"
				skeletonClassName="h-24 rounded-2xl"
				skeletonCount={3}
				onRetry={refetch}
			>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{items.map((item, index) => {
						const selected = item.id === selectedId;
						const Icon = item.id ? LuTag : LuLayoutGrid;

						return (
							<button
								key={item.id ?? "all"}
								type="button"
								aria-pressed={selected}
								onClick={() => onSelect(item.id)}
								className={`flex items-center gap-3 rounded-2xl border p-4 text-start transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focused ${
									selected
										? "border-primary bg-primary-secondary shadow-raised"
										: "border-secondary bg-surface-raised hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-raised"
								}`}
							>
								<span
									className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${iconTints[index % iconTints.length]}`}
								>
									<Icon className="size-5" />
								</span>

								<span className="flex min-w-0 flex-1 flex-col gap-0.5">
									<span className="truncate font-display text-base font-semibold text-default">
										{item.name}
									</span>
									{item.desc && (
										<span className="line-clamp-2 text-xs text-secondary">
											{item.desc}
										</span>
									)}
								</span>
							</button>
						);
					})}
				</div>
			</ResultsState>
		</section>
	);
};

export default HomeCategories;
