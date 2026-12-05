import { useState, type ReactNode } from "react";
import { type TabsProps as HeroTabsProps } from "@heroui/react";
import { useTranslation } from "react-i18next";

import { type TabsStyleProps, tabsStyles } from "./tabsStyles";

export interface TabItem {
	id: string;
	label: ReactNode;
	isDisabled?: boolean;
	ariaLabel?: string;
	className?: string;
}

export interface TabsProps
	extends Omit<HeroTabsProps, keyof TabsStyleProps | "children" | "className">, TabsStyleProps {
	items: TabItem[];
	showSeparator?: boolean;
	label?: string;
	className?: string;
}

const selectedSurface: Record<string, string> = {
	primary: "bg-surface-raised shadow-sm",
	secondary: "bg-surface-raised shadow-sm",
	tertiary: "bg-primary-secondary text-primary",
	ghost: "bg-surface-raised shadow-sm",
	default: "",
};

export const Tabs = ({
	items,
	size,
	radius,
	variant = "primary",
	fitContent,
	iconOnly,
	showSeparator = false,
	label,
	className,
	selectedKey,
	defaultSelectedKey,
	onSelectionChange,
	isDisabled = false,
	isNavigation = false,
}: TabsProps & { defaultSelectedKey?: string | null; isNavigation?: boolean }) => {
	const [uncontrolledKey, setUncontrolledKey] = useState(defaultSelectedKey ?? null);
	const activeKey = selectedKey ?? uncontrolledKey;
	const { t } = useTranslation();
	const resolvedLabel = label ?? t("Tabs.options");
	const styles = tabsStyles({ size, radius, variant, fitContent, iconOnly });

	return (
		<div
			role="group"
			data-orientation="horizontal"
			aria-label={resolvedLabel}
			className={styles.base({ className })}
		>
			<div className={styles.tabListContainer()}>
				<div data-orientation="horizontal" className={styles.tabList()}>
					{items.map((item, index) => {
						const isSelected = activeKey === item.id;
						return (
							<button
								key={item.id}
								type="button"
								{...(isNavigation
									? isSelected
										? { "aria-current": "page" as const }
										: {}
									: { "aria-pressed": isSelected })}
								aria-label={item.ariaLabel}
								disabled={isDisabled || item.isDisabled}
								{...(isSelected ? { "data-selected": "true" } : {})}
								onClick={() => {
									if (selectedKey === undefined) {
										setUncontrolledKey(item.id);
									}
									onSelectionChange?.(item.id);
								}}
								className={`${styles.tab({ className: item.className })} ${
									isSelected ? (selectedSurface[variant ?? "primary"] ?? "") : ""
								}${
									(variant ?? "primary") === "default"
										? isSelected
											? " border-b-2 border-primary"
											: " border-b-2 border-transparent"
										: ""
								}`}
							>
								{showSeparator && index > 0 && (
									<span className={styles.separator()} aria-hidden="true" />
								)}
								{item.label}
							</button>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default Tabs;
